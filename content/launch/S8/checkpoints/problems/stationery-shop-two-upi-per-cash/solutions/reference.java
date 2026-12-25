import java.io.*;
import java.util.*;

public class Main {
    // Return {length, start} of the longest stretch with twice as many U as C.
    static int[] fairStretch(String log) {
        int n = log.length();
        int[] first = new int[3 * n + 1];
        Arrays.fill(first, -1);
        int total = 2 * n, best = 0, start = 0;
        first[total] = 0;
        for (int i = 1; i <= n; i++) {
            total += log.charAt(i - 1) == 'U' ? 1 : -2;
            if (first[total] < 0) first[total] = i;  // viz: bill
            else if (i - first[total] > best) {
                best = i - first[total];
                start = first[total] + 1;
            }
        }
        return new int[] {best, start};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int[] answer = fairStretch(in.next());
        System.out.println(answer[0] + " " + answer[1]);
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
