import java.io.*;
import java.util.*;

public class Main {
    static String reverseWords(String line) {
        // Store the words first; StringTokenizer skips every extra space.
        ArrayList<String> words = new ArrayList<>();
        StringTokenizer st = new StringTokenizer(line, " ");
        while (st.hasMoreTokens()) words.add(st.nextToken());
        // Then walk the list from the end. A space goes only between two words.
        StringBuilder r = new StringBuilder();
        for (int k = words.size() - 1; k >= 0; k--) {
            if (r.length() > 0) r.append(' ');
            r.append(words.get(k));  // viz: take
        }
        return r.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String line = in.nextLine();
        System.out.println(reverseWords(line));
    }
}

// Reads input fast. Here you only call in.nextLine(), which returns one whole line.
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
