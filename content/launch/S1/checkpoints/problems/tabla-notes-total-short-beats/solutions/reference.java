import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int total = 0;
        for (int i = 0; i < n; i++) {
            char note = in.next().charAt(0);
            int beats;
            switch (note) {
                case 'L': beats = 8; break;
                case 'H': beats = 4; break;
                case 'Q': beats = 2; break;
                default: beats = 1;
            }
            total += beats;  // viz: note
        }
        System.out.println(total);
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
