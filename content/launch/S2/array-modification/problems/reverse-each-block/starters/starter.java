import java.io.*;
import java.util.*;

public class Main {
    // Reverse the boxes a[left..right] in place: swap the two ends and walk inwards.
    static void reverseRange(int[] a, int left, int right) {
        // TODO: your code here
    }

    // Reverse every block of k boxes of a, in place. The last block may be shorter
    // and must be reversed too. Tip: call reverseRange once per block.
    static void reverseBlocks(int[] a, int k) {
        // TODO: your code here
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        reverseBlocks(a, k);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(a[i]);
        }
        out.append('\n');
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
