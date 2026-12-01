import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        // Number v owns index v - 1. Seeing v makes a[v - 1] negative: "v is on some badge".
        // A cell may already be negative, so read the number with Math.abs and never flip it back.
        for (int i = 0; i < n; i++) {
            int v = Math.abs(a[i]);
            if (a[v - 1] > 0) {
                a[v - 1] = -a[v - 1];  // viz: mark
            }
        }
        // A cell that is still positive was never marked: its number i + 1 is on no badge.
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (a[i] > 0) {
                if (out.length() > 0) out.append(' ');
                out.append(i + 1);  // viz: missing
            }
        }
        if (out.length() == 0) out.append("NONE");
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
