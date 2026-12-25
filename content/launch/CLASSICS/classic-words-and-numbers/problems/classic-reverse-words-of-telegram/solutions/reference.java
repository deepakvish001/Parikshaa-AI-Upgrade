import java.io.*;
import java.util.*;

public class Main {
    // Return the words of line in reverse order, one space between them.
    static String reverseWords(String line) {
        StringBuilder out = new StringBuilder();
        int end = line.length();
        while (end > 0) {
            while (end > 0 && line.charAt(end - 1) == ' ') end--;
            int start = end;
            while (start > 0 && line.charAt(start - 1) != ' ') start--;
            if (start < end) {
                if (out.length() > 0) out.append(' ');
                out.append(line, start, end);  // viz: take
            }
            end = start;
        }
        return out.toString();
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        System.out.println(reverseWords(in.readLine()));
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
