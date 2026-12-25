import java.io.*;
import java.util.*;

public class Main {
    static int capsPresses(String word) {
        int on = 0, presses = 0;
        for (int i = 0; i < word.length(); i++) {
            char c = word.charAt(i);
            int need = (c >= 'A' && c <= 'Z') ? 1 : 0;  // viz: letter
            if (need != on) {
                presses++;
                on = need;
            }
        }
        return presses;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String word = in.next();
        System.out.println(capsPresses(word));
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
