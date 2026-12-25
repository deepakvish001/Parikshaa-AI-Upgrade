import java.io.*;
import java.util.*;

public class Main {
    // a[i] is the old number of packet i + 1. Return {count of codes, smallest code or -1}.
    static long[] secretCodes(int n, long S, int[] a) {
        int[] column = new int[30];
        for (int v : a)
            for (int b = 0; b < 30; b++) column[b] += (v >> b) & 1;  // viz: col
        long[] ways = new long[n + 1], smallest = new long[n + 1], nextWays = new long[n + 1], nextSmallest = new long[n + 1];
        int[] live = new int[n + 1], nextLive = new int[n + 1];
        int size = 1;
        ways[0] = 1;
        for (int b = 0; b < 30; b++) {
            int want = (int) ((S >> b) & 1);
            int nextSize = 0;
            for (int i = 0; i < size; i++) {
                int carry = live[i];
                for (int one = 0; one < 2; one++) {
                    int total = carry + (one == 1 ? n - column[b] : column[b]);
                    if ((total & 1) != want) continue;
                    int key = total >> 1;  // viz: bit
                    long code = smallest[carry] | ((long) one << b);
                    if (nextWays[key] == 0) {
                        nextLive[nextSize++] = key;
                        nextSmallest[key] = code;
                    } else {
                        nextSmallest[key] = Math.min(nextSmallest[key], code);
                    }
                    nextWays[key] += ways[carry];
                }
                ways[carry] = 0;
            }
            long[] t = ways; ways = nextWays; nextWays = t;
            t = smallest; smallest = nextSmallest; nextSmallest = t;
            int[] u = live; live = nextLive; nextLive = u;
            size = nextSize;
        }
        long last = S >> 30;
        if (last > n || ways[(int) last] == 0) return new long[] {0, -1};
        return new long[] {ways[(int) last], smallest[(int) last]};  // viz: done
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long S = in.nextLong();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        long[] answer = secretCodes(n, S, a);
        System.out.println(answer[0] + " " + answer[1]);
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
