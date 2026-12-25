import java.io.*;
import java.util.*;

public class Main {
    // Return the finished lines, each exactly width long.
    static List<String> formatNotice(String[] words, int width) {
        List<String> lines = new ArrayList<>();
        int n = words.length, start = 0;
        while (start < n) {
            int end = start + 1;
            int length = words[start].length();
            while (end < n && length + 1 + words[end].length() <= width) {
                length += 1 + words[end].length();
                end++;
            }
            int gaps = end - start - 1;
            StringBuilder text = new StringBuilder(words[start]);
            if (end == n) {
                for (int i = start + 1; i < end; i++) text.append('.').append(words[i]);
                while (text.length() < width) text.append('.');
            } else if (gaps == 0) {
                int left = (width - length) / 2;
                for (int i = 0; i < left; i++) text.insert(0, '.');
                while (text.length() < width) text.append('.');
            } else {
                int dots = width - length + gaps;
                int each = dots / gaps, extra = dots % gaps;
                for (int i = 0; i < gaps; i++) {
                    boolean more = lines.size() % 2 == 0 ? i < extra : i >= gaps - extra;
                    int count = each + (more ? 1 : 0);
                    for (int j = 0; j < count; j++) text.append('.');
                    text.append(words[start + i + 1]);
                }
            }
            lines.add(text.toString());  // viz: line
            start = end;
        }
        return lines;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int width = in.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) words[i] = in.next();
        System.out.println(String.join("\n", formatNotice(words, width)));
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
