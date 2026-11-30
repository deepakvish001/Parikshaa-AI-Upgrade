import java.io.*;
import java.util.*;

public class Main {
    // Walk both versions part by part. i and j point at the start of the next part.
    // A version that has run out gives 0 for every missing part.
    // Returns 1 if a is newer, -1 if b is newer, 0 if they are the same version.
    static int compareVersions(String a, String b) {
        int n = a.length(), m = b.length();
        int i = 0, j = 0;
        while (i < n || j < m) {
            long x = 0;
            while (i < n && a.charAt(i) != '.') {
                x = x * 10 + (a.charAt(i) - '0');
                i++;
            }
            long y = 0;
            while (j < m && b.charAt(j) != '.') {
                y = y * 10 + (b.charAt(j) - '0');
                j++;
            }
            if (x != y) {  // viz: part
                if (x > y) return 1;
                return -1;
            }
            i++;  // step over the dot
            j++;
        }
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String a = in.next(), b = in.next();
            int c = compareVersions(a, b);
            String label;
            if (c > 0) label = "FIRST";
            else if (c < 0) label = "SECOND";
            else label = "SAME";
            out.append(label).append('\n');  // viz: print
        }
        System.out.print(out);
    }
}

// Reads input fast. You only call in.nextInt() / in.next().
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
