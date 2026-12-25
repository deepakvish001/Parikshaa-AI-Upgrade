import java.io.*;
import java.util.*;

public class Main {
    static final long BASE = 1L << 20;

    // a run is one number: colour * BASE + count
    static long[] smallestRotation(long[] ring) {
        int n = ring.length, i = 0, j = 1, same = 0;
        while (i < n && j < n && same < n) {
            long a = ring[(i + same) % n], b = ring[(j + same) % n];
            if (a == b) {
                same++;
                continue;
            }
            if (a > b) i += same + 1;
            else j += same + 1;
            if (i == j) j++;
            same = 0;
        }
        long[] out = new long[n];
        int start = Math.min(i, j);
        for (int x = 0; x < n; x++) out[x] = ring[(start + x) % n];
        return out;
    }

    // k[i] is the bunch size of colour i (from 1); a bangle is an array of {colour, count}. Return the answers.
    static int[] sameBangle(int[] k, int[][][] bangles) {
        TreeMap<long[], Integer> first = new TreeMap<>((x, y) -> Arrays.compare(x, y));
        int[] answer = new int[bangles.length];
        for (int t = 0; t < bangles.length; t++) {
            int[] colours = new int[bangles[t].length];
            int[] counts = new int[bangles[t].length];
            int top = 0, before = 0;
            for (int[] run : bangles[t]) {
                int colour = run[0], beads = run[1];
                boolean joined = before == colour;
                before = colour;
                if (joined && top > 0 && colours[top - 1] == colour) beads += counts[--top];
                beads %= k[colour];
                if (beads > 0) {
                    colours[top] = colour;
                    counts[top++] = beads;  // viz: push
                }
            }
            int lo = 0, hi = top - 1;
            while (lo < hi && colours[lo] == colours[hi]) {
                int beads = (counts[lo] + counts[hi]) % k[colours[lo]];
                hi--;
                if (beads > 0) {
                    counts[lo] = beads;
                    break;
                }
                lo++;
            }
            int n = hi - lo + 1;
            long[] ring = new long[n], back = new long[n];
            for (int i = 0; i < n; i++) {
                ring[i] = colours[lo + i] * BASE + counts[lo + i];
                back[n - 1 - i] = ring[i];
            }
            long[] name = smallestRotation(ring), other = smallestRotation(back);
            if (Arrays.compare(other, name) < 0) name = other;
            Integer seen = first.putIfAbsent(name, t + 1);
            answer[t] = seen == null ? t + 1 : seen;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), c = in.nextInt();
        int[] k = new int[c + 1];
        for (int i = 1; i <= c; i++) k[i] = in.nextInt();
        int[][][] bangles = new int[m][][];
        for (int t = 0; t < m; t++) {
            int r = in.nextInt();
            bangles[t] = new int[r][2];
            for (int[] run : bangles[t]) {
                run[0] = in.nextInt();
                run[1] = in.nextInt();
            }
        }
        StringBuilder out = new StringBuilder();
        for (int x : sameBangle(k, bangles)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
