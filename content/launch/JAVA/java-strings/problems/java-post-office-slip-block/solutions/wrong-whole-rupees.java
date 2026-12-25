import java.io.*;
import java.util.*;

public class Main {
    static String slip(String name, String city, int grams) {
        String form = """
            "SPEED" POST
              To:   %-10.10s|
              City: %s

              Weight: %05d g
              Charge: Rs %.2f
              Sign:   \s
            Keep this slip safe \
            till the parcel is delivered.
            ---
            """;
        return String.format(Locale.ROOT, form, name, city, grams, (double) ((2000 + 3 * grams) / 100));
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String[] p = br.readLine().trim().split(" ");
            String s = slip(p[0], p[1], Integer.parseInt(p[2]));
            out.append(s.lines().count()).append('\n').append(s.length()).append('\n');
            out.append(s.replace(' ', '.')).append("END\n");
        }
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
