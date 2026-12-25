import java.io.*;
import java.util.*;

public class Main {
    // Return the presses as "p c" lines in order, or null when it cannot be done.
    static List<String> pressPlan(int n, int k, String s) {
        int run = 0, start = -1;
        for (int i = 0; i < n; i++) {
            run = (i > 0 && s.charAt(i) == s.charAt(i - 1)) ? run + 1 : 1;
            if (run >= k) {
                start = i - k + 1;
                break;
            }
        }
        if (start < 0) return null;
        List<String> presses = new ArrayList<>();
        for (int i = 0; i < start; i++) presses.add((i + 1) + " " + s.charAt(i));  // viz: before
        for (int end = n - 1; end >= start + k; end--) presses.add((end - k + 2) + " " + s.charAt(end));  // viz: after
        presses.add((start + 1) + " " + s.charAt(start));  // viz: last
        return presses;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        List<String> presses = pressPlan(n, k, in.next());
        if (presses == null) {
            System.out.println(-1);
            return;
        }
        System.out.println(presses.size());
        System.out.println(String.join("\n", presses));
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
