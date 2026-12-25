import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest finished strip that begins with shot, or "-1".
    static String finishStrip(int k, int L, String shot) {
        int total = 1;
        for (int i = 0; i < L; i++) total *= k;
        int nodes = total / k;
        boolean[] used = new boolean[total];
        long code = 0;
        int len = shot.length();
        for (int i = 0; i < len; i++) {
            code = (code * k + (shot.charAt(i) - '0')) % total;
            if (i >= L - 1) {
                if (used[(int) code]) return "-1";
                used[(int) code] = true;
            }
        }
        int left = total - (len - L + 1);
        int[] pointer = new int[nodes];
        int[] at = new int[total + 2];
        int[] via = new int[total + 2];
        at[0] = (int) (code % nodes);
        via[0] = -1;
        int top = 1;
        StringBuilder digits = new StringBuilder();
        while (top > 0) {
            int node = at[top - 1];
            int d = pointer[node];
            int base = node * k;
            while (d < k && used[base + d]) d++;
            if (d < k) {
                pointer[node] = d + 1;
                used[base + d] = true;
                at[top] = (base + d) % nodes; via[top++] = d;  // viz: go
            } else {
                top--;
                if (via[top] >= 0) digits.append(via[top]);  // viz: back
            }
        }
        if (digits.length() != left) return "-1";
        return shot + digits.reverse();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        int L = in.nextInt();
        String shot = in.next();
        System.out.println(finishStrip(k, L, shot));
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
