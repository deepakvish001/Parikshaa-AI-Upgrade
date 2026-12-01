import java.io.*;
import java.util.*;

// Bug: keeps the weights in int. 4096 lumps of 10^6 grams knead into one lump of about 4 * 10^9
// grams, which passes 2147483647 and wraps round.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] st = new int[n];
        int size = 0;
        for (int i = 0; i < n; i++) {
            st[size++] = in.nextInt();
            while (size >= 2 && st[size - 1] == st[size - 2]) {
                int top = st[--size];
                st[size - 1] = top * 2;
            }
        }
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
