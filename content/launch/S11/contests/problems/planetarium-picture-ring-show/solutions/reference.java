import java.io.*;
import java.util.*;

public class Main {
    static int idx(int p, long d, long off, int n) {
        return (int) (((d * (p - 1 - off)) % n + n) % n);
    }

    // ops[j] = {t, a, b}. Return the answers of the questions.
    static List<Integer> runShow(int n, int[][] ops) {
        int[] pic = new int[n];
        int[] at = new int[n + 1];
        for (int i = 0; i < n; i++) { pic[i] = i + 1; at[i + 1] = i; }
        long d = 1, off = 0;
        List<Integer> out = new ArrayList<>();
        for (int[] o : ops) {
            int t = o[0], a = o[1], b = o[2];
            if (t == 1) off = (off + a) % n;  // viz: move
            else if (t == 2) { d = -d; off = (n - 1 - off + n) % n; }  // viz: mirror
            else if (t == 3) {
                int i = idx(a, d, off, n), j = idx(b, d, off, n);
                int keep = pic[i]; pic[i] = pic[j]; pic[j] = keep;
                at[pic[i]] = i; at[pic[j]] = j;  // viz: swap
            } else if (t == 4) out.add(pic[idx(a, d, off, n)]);  // viz: place
            else out.add((int) (((d * at[a] + off) % n + n) % n) + 1);  // viz: find
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[][] ops = new int[q][3];
        for (int[] o : ops) for (int k = 0; k < 3; k++) o[k] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int x : runShow(n, ops)) sb.append(x).append('\n');
        System.out.print(sb);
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
