import java.io.*;
import java.util.*;

public class Main {
    static String build(String[] words, int start, int end, int letters, int width, boolean last) {
        int gaps = end - start - 1;
        StringBuilder text = new StringBuilder(words[start]);
        if (last || gaps == 0) {
            for (int k = start + 1; k < end; k++) text.append('.').append(words[k]);
            while (text.length() < width) text.append('.');
        } else {
            int each = (width - letters) / gaps, extra = (width - letters) % gaps;
            for (int k = 0; k < gaps; k++) {
                int dots = each + (k < extra ? 1 : 0);
                for (int d = 0; d < dots; d++) text.append('.');
                text.append(words[start + 1 + k]);
            }
        }
        return text.toString();
    }

    // Return the lines of the poster, each exactly width characters, dots as spaces.
    static java.util.List<String> justify(String[] words, int width) {
        java.util.List<String> lines = new java.util.ArrayList<>();
        int start = 0, letters = 0;
        for (int i = 0; i < words.length; i++) {
            if (letters + words[i].length() + (i - start) > width) {
                lines.add(build(words, start, i, letters, width, false));
                start = i;
                letters = 0;
            }
            letters += words[i].length();  // viz: take
        }
        lines.add(build(words, start, words.length, letters, width, true));
        return lines;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int width = in.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) words[i] = in.next();
        StringBuilder all = new StringBuilder();
        for (String line : justify(words, width)) all.append(line).append('\n');
        System.out.print(all);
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
