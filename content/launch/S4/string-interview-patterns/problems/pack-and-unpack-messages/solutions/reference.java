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
                for (int t = 0; t < k; t++) {
                    String w = in.next();
                    String piece = w.length() + "#" + w;
                    out.append(piece);   // viz: pack
                }
                out.append('\n');
            } else {
                String s = in.next();
                List<String> words = new ArrayList<>();
                int i = 0;
                while (i < s.length()) {
                    int j = s.indexOf('#', i);   // the first '#' after i ends the length
                    int length = Integer.parseInt(s.substring(i, j));
                    String word = s.substring(j + 1, j + 1 + length);
                    words.add(word);   // viz: unpack
                    i = j + 1 + length;
                }
                out.append(words.size());
                for (String w : words) out.append(' ').append(w);
                out.append('\n');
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
