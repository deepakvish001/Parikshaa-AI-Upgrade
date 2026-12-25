import java.io.*;
import java.util.*;

public class Main {
    static final int WORDS = 1600;
    static long[][] bits = new long[18][WORDS];
    static boolean[] needed = new boolean[1 << 17];
    static int[] head = new int[1 << 17], link, start;
    static char[] result;

    static void walk(int d, int depth) {
        long[] cur = bits[depth];
        for (int i = head[d]; i >= 0; i = link[i]) {
            int s = start[i];
            result[i] = ((cur[s >> 6] >>> (s & 63)) & 1) != 0 ? '1' : '0';  // viz: read
        }
        int k = 0;
        while ((1 << k) <= d) k++;
        for (; k < 17; k++) {
            int child = d | (1 << k);
            if (!needed[child]) continue;
            long[] next = bits[depth + 1];
            int step = 1 << k, w = step >> 6, b = step & 63;
            for (int x = 0; x < WORDS; x++) {
                long low = x + w < WORDS ? cur[x + w] : 0;
                long high = x + w + 1 < WORDS ? cur[x + w + 1] : 0;
                long moved = b != 0 ? (low >>> b) | (high << (64 - b)) : low;
                next[x] = cur[x] ^ moved;
            }
            walk(child, depth + 1);
        }
    }

    // part i is l[i]..r[i]. Return a string with one colour per part.
    static String topStones(int n, String row, int[] l, int[] r) {
        int q = l.length;
        link = new int[q];
        start = new int[q];
        result = new char[q];
        Arrays.fill(head, -1);
        for (int i = 0; i < q; i++) {
            int d = r[i] - l[i];
            start[i] = l[i] - 1;
            link[i] = head[d];
            head[d] = i;
            while (d > 0 && !needed[d]) {
                needed[d] = true;
                d ^= Integer.highestOneBit(d);
            }
        }
        for (int s = 0; s < n; s++)
            if (row.charAt(s) == '1') bits[0][s >> 6] |= 1L << (s & 63);
        walk(0, 0);
        return new String(result);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        String row = in.next();
        int[] l = new int[q], r = new int[q];
        for (int i = 0; i < q; i++) {
            l[i] = in.nextInt();
            r[i] = in.nextInt();
        }
        System.out.println(topStones(n, row, l, r));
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
