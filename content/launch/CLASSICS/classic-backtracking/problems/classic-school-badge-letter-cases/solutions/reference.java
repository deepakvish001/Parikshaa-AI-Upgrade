import java.io.*;
import java.util.*;

public class Main {
    static void stamp(String s, int i, char[] path, List<String> codes) {
        if (i == s.length()) {
            codes.add(new String(path));  // viz: save
            return;
        }
        char c = s.charAt(i);
        if (Character.isDigit(c)) {
            path[i] = c;  // viz: put
            stamp(s, i + 1, path, codes);
        } else {
            path[i] = Character.toUpperCase(c);
            stamp(s, i + 1, path, codes);
            path[i] = Character.toLowerCase(c);
            stamp(s, i + 1, path, codes);
        }
    }

    // Return every case variant of s (digits fixed), in dictionary order.
    static List<String> badgeCases(String s) {
        List<String> codes = new ArrayList<>();
        stamp(s, 0, new char[s.length()], codes);
        return codes;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        System.out.println(String.join("\n", badgeCases(s)));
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
