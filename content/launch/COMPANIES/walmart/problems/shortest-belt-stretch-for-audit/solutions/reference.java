import java.io.*;
import java.util.*;

public class Main {
    // Return {length, start} with start from 1, or {-1, 0}.
    static int[] auditStretch(int n, int k, int m, int[] code) {
        int[] have = new int[100001];
        int ready = 0, left = 0, best = -1, at = 0;
        for (int right = 0; right < n; right++) {
            have[code[right]]++;  // viz: add
            if (have[code[right]] == m) ready++;
            while (ready >= k) {
                if (best < 0 || right - left + 1 < best) {
                    best = right - left + 1;
                    at = left + 1;
                }
                if (have[code[left]] == m) ready--;
                have[code[left]]--;
                left++;
            }
        }
        return new int[] {best, at};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int m = in.nextInt();
        int[] code = new int[n];
        for (int i = 0; i < n; i++) code[i] = in.nextInt();
        int[] answer = auditStretch(n, k, m, code);
        System.out.println(answer[0] < 0 ? "-1" : answer[0] + " " + answer[1]);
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
