import java.io.*;
import java.util.*;

public class Main {
    // Wrong: == compares references, not letters. A word read from the input is a new String object,
    // so w == shorts[i] is never true and no shortcut is ever replaced.
    static String expandWord(String w, String[] shorts, String[] fulls) {
        for (int i = 0; i < shorts.length; i++) {
            if (w == shorts[i]) return fulls[i];
        }
        return w;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        String[] shorts = new String[k], fulls = new String[k];
        for (int i = 0; i < k; i++) {
            shorts[i] = in.next();
            fulls[i] = in.next();
        }
        String message = in.nextLine();
        StringTokenizer words = new StringTokenizer(message, " ");
        StringBuilder out = new StringBuilder();
        boolean first = true;
        while (words.hasMoreTokens()) {
            String piece = expandWord(words.nextToken(), shorts, fulls);
            if (!first) out.append(' ');
            out.append(piece);
            first = false;
        }
        System.out.println(out);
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
