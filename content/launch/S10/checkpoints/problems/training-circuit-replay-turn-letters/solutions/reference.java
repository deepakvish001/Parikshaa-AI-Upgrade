import java.io.*;
import java.util.*;

public class Main {
    // Return "F k", "B k" or "NO".
    static String matchCircuit(String plan, String flown) {
        int n = plan.length();
        int[] fail = new int[n];
        for (int i = 1, k = 0; i < n; i++) {
            while (k > 0 && flown.charAt(i) != flown.charAt(k)) k = fail[k - 1];
            if (flown.charAt(i) == flown.charAt(k)) k++;
            fail[i] = k;  // viz: border
        }
        int[] forward = starts(plan + plan, flown, fail);  // viz: ahead
        if (forward[0] >= 0) return "F " + forward[0];
        StringBuilder mirror = new StringBuilder();
        for (int i = n - 1; i >= 0; i--) {
            char c = plan.charAt(i);
            mirror.append(c == 'L' ? 'R' : c == 'R' ? 'L' : 'S');
        }
        int[] backward = starts(mirror.toString() + mirror, flown, fail);  // viz: astern
        if (backward[1] >= 0) return "B " + (n - 1 - backward[1]);
        return "NO";
    }

    static int[] starts(String text, String flown, int[] fail) {
        int n = flown.length(), have = 0, first = -1, last = -1;
        for (int i = 0; i < text.length(); i++) {
            while (have > 0 && text.charAt(i) != flown.charAt(have)) have = fail[have - 1];
            if (text.charAt(i) == flown.charAt(have)) have++;
            if (have == n) {
                if (i - n + 1 < n) {
                    if (first < 0) first = i - n + 1;
                    last = i - n + 1;
                }
                have = fail[have - 1];
            }
        }
        return new int[] {first, last};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String plan = in.next();
        String flown = in.next();
        System.out.println(matchCircuit(plan, flown));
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
