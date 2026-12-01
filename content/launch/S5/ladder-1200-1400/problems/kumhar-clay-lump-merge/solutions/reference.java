import java.io.*;
import java.util.*;

public class Main {
    // The row left of the current lump never has two equal neighbours, so the leftmost equal pair is
    // always "the newest lump and the one just before it". A stack (an array with a top index) keeps
    // that left part. Returns the number of lumps; st[0..size) holds them.
    static int kneadAll(long[] w, long[] st) {
        int size = 0;
        for (long x : w) {
            st[size++] = x;  // viz: push
            while (size >= 2 && st[size - 1] == st[size - 2]) {
                long top = st[--size];
                st[size - 1] = top * 2;  // viz: knead
            }
        }
        return size;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] w = new long[n];
        for (int i = 0; i < n; i++) w[i] = in.nextLong();
        long[] st = new long[n];
        int size = kneadAll(w, st);
        StringBuilder sb = new StringBuilder();
        sb.append(size).append('\n');
        for (int i = 0; i < size; i++) {
            if (i > 0) sb.append(' ');
            sb.append(st[i]);
        }
        sb.append('\n');
        System.out.print(sb);
    }
}

// Reads words and numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
