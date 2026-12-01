import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String kind = in.next();
            if (kind.equals("ENCODE")) {
                int k = in.nextInt();
                String[] words = new String[k];
                for (int t = 0; t < k; t++) words[t] = in.next();
                // TODO: pack the words as <length>#<word> and append the packed string to out
            } else {
                String s = in.next();
                // TODO: unpack s and append "<count> <word> <word> ..." to out
            }
        }
        System.out.print(out);
    }
}

// Reads tokens fast. You only call in.next() / in.nextInt().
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
