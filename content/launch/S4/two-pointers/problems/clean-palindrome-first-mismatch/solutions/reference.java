import java.io.*;
import java.util.*;

public class Main {
    static boolean keep(char c) {
        // Letters and digits are kept; spaces and punctuation are skipped.
        return (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || (c >= '0' && c <= '9');
    }

    static String check(String s) {
        // Positions printed are 1-based places in the original line.
        int l = 0, r = s.length() - 1;
        while (l < r) {
            if (!keep(s.charAt(l))) {
                l++;  // viz: skip-left
            } else if (!keep(s.charAt(r))) {
                r--;  // viz: skip-right
            } else {
                char a = Character.toLowerCase(s.charAt(l)), b = Character.toLowerCase(s.charAt(r));  // viz: compare
                if (a != b) return "NO " + (l + 1) + " " + (r + 1);
                l++;
                r--;
            }
        }
        return "YES";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = Integer.parseInt(in.nextLine().trim());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) {
            out.append(check(in.nextLine())).append('\n');
        }
        System.out.print(out);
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

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    String nextLine() throws IOException {
        String line = br.readLine();
        return line == null ? "" : line;
    }
}
