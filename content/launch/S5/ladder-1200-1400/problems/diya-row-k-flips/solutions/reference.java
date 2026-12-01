import java.io.*;
import java.util.*;

public class Main {
    // Greedy from the left: the leftmost dark diya can only be fixed by a press that starts at it.
    // Presses never need to repeat (two presses on the same block cancel), and their order does not
    // matter. q[head..tail) holds the starts of the presses that still cover the current diya.
    static long fewestFlips(String s, int k) {
        int n = s.length();
        int[] q = new int[n];
        int head = 0, tail = 0;
        long presses = 0;
        for (int i = 0; i < n; i++) {
            if (tail > head && q[head] + k <= i) {
                head++;  // viz: expire
            }
            boolean lit = (s.charAt(i) == '1') != ((tail - head) % 2 == 1);
            if (!lit) {
                if (i + k > n) return -1;
                q[tail++] = i;
                presses++;  // viz: press
            }
        }
        return presses;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        String s = in.next();
        System.out.println(fewestFlips(s, k));
    }
}

// Reads words and numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
