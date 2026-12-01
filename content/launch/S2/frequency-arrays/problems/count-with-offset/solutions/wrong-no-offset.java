import java.io.*;
import java.util.*;

public class Main {
    // Wrong: forgets the offset and counts in box x itself. The first negative reading
    // asks for a box like cnt[-35], and Java throws ArrayIndexOutOfBoundsException.
    static int[] countWithOffset(int[] a) {
        int[] cnt = new int[2001];
        for (int i = 0; i < a.length; i++) {
            cnt[a[i]]++;
        }
        return cnt;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] cnt = countWithOffset(a);
        StringBuilder out = new StringBuilder();
        for (int b = 0; b < cnt.length; b++) {
            if (cnt[b] > 0) out.append(b).append(' ').append(cnt[b]).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
