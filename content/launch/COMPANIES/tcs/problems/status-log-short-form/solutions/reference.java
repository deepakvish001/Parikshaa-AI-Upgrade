import java.io.*;
import java.util.*;

public class Main {
    static String shortLog(String log) {
        StringBuilder out = new StringBuilder();
        int n = log.length();
        int start = 0;
        while (start < n) {
            int end = start;
            boolean capital = false;
            while (end < n && Character.toLowerCase(log.charAt(end)) == Character.toLowerCase(log.charAt(start))) {
                if (Character.isUpperCase(log.charAt(end))) capital = true;
                end++;
            }
            char letter = capital ? Character.toUpperCase(log.charAt(start)) : Character.toLowerCase(log.charAt(start));
            int left = end - start;
            while (left > 0) {
                int size = Math.min(9, left);
                out.append(size >= 3 ? "" + size + letter : String.valueOf(letter).repeat(size));  // viz: write
                left -= size;
            }
            start = end;
        }
        return out.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(shortLog(in.next()));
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
