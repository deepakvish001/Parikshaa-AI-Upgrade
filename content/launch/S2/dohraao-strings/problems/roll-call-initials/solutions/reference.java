import java.io.*;
import java.util.*;

public class Main {
    // The last word is the surname; every word before it gives one initial.
    static String rollCallName(String line) {
        StringTokenizer st = new StringTokenizer(line, " ");
        String surname = "";
        StringBuilder initials = new StringBuilder();
        while (st.hasMoreTokens()) {
            String w = st.nextToken();
            if (!surname.isEmpty()) {
                initials.append(Character.toUpperCase(surname.charAt(0)));  // viz: initial
                initials.append('.');
            }
            surname = w;  // the word seen last so far
        }
        return surname.toUpperCase() + " " + initials;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            String name = rollCallName(in.nextLine());
            out.append(name).append('\n');  // viz: print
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
