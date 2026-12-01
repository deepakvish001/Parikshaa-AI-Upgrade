import java.io.*;
import java.util.*;

// Reads the length as the single digit before '#'. Words of 10 or more characters have a
// 2-digit length, so the decoder cuts them wrong.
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
                    out.append(w.length()).append('#').append(w);
                }
                out.append('\n');
            } else {
                String s = in.next();
                List<String> words = new ArrayList<>();
                int i = 0;
                while (i < s.length()) {
                    int length = Math.max(0, s.charAt(i) - '0');
                    int start = Math.min(s.length(), i + 2);
                    int end = Math.min(s.length(), start + length);
                    words.add(s.substring(start, end));
                    i = Math.max(i + 1, start + length);
                }
                out.append(words.size());
                for (String w : words) out.append(' ').append(w);
                out.append('\n');
            }
        }
        System.out.print(out);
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
}
