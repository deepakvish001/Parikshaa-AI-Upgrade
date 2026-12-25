import java.io.*;
import java.util.*;

public class Main {
    static String justify(int w, List<String> pieces) {
        int gaps = pieces.size() - 1, letters = 0;
        for (String p : pieces) letters += p.length();
        StringBuilder text = new StringBuilder(pieces.get(0));
        if (gaps == 0) {
            while (text.length() < w) text.append('.');
            return text.toString();
        }
        int base = (w - letters) / gaps, extra = (w - letters) % gaps;
        for (int i = 0; i < gaps; i++) {
            for (int d = base + (i < extra ? 1 : 0); d > 0; d--) text.append('.');
            text.append(pieces.get(i + 1));
        }
        return text.toString();
    }
    // Return the lines, each exactly w characters.
    static List<String> printStrip(int w, String[] words) {
        List<String> lines = new ArrayList<>();
        List<String> pieces = new ArrayList<>();
        int used = 0;
        for (String word : words) {
            int start = 0;
            while (true) {
                int rest = word.length() - start;
                int need = pieces.isEmpty() ? rest : used + 1 + rest;
                if (need <= w) {
                    pieces.add(word.substring(start));  // viz: place
                    used = need;
                    break;
                }
                int room = pieces.isEmpty() ? w : w - used - 1;
                if (room >= 3) {
                    pieces.add(word.substring(start, start + room - 1) + "-");  // viz: cut
                    start += room - 1;
                    used = w;
                }
                lines.add(justify(w, pieces));
                pieces.clear();
                used = 0;
            }
        }
        StringBuilder text = new StringBuilder(String.join(".", pieces));
        while (text.length() < w) text.append('.');
        lines.add(text.toString());
        return lines;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), w = in.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) words[i] = in.next();
        StringBuilder out = new StringBuilder();
        for (String l : printStrip(w, words)) out.append(l).append('\n');
        System.out.print(out);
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
