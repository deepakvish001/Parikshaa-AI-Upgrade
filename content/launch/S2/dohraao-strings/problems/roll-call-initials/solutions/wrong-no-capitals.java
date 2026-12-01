import java.io.*;
import java.util.*;

public class Main {
    // Wrong: copies the surname and the initials as they were typed, so "priya nair" prints
    // "nair p." instead of "NAIR P.".
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            String[] words = in.nextLine().split(" ");
            StringBuilder initials = new StringBuilder();
            for (int j = 0; j < words.length - 1; j++) initials.append(words[j].charAt(0)).append('.');
            out.append(words[words.length - 1]).append(' ').append(initials).append('\n');
        }
        System.out.print(out);
    }
}

// Reads input fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong()
// for words and numbers, or in.nextLine() for one whole line.
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    String nextLine() throws IOException {
        st = null;
        return br.readLine();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
