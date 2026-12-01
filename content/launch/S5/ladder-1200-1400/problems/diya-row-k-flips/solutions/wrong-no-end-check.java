import java.io.*;
import java.util.*;

// Bug: forgets that a block must fit inside the row. Near the right end it still "presses" a block
// that would hang off the end, so an impossible row gets a count instead of -1.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        String s = in.next();
        int[] q = new int[n];
        int head = 0, tail = 0;
        long presses = 0;
        for (int i = 0; i < n; i++) {
            if (tail > head && q[head] + k <= i) head++;
            boolean lit = (s.charAt(i) == '1') != ((tail - head) % 2 == 1);
            if (!lit) {
                q[tail++] = i;
                presses++;
            }
        }
        System.out.println(presses);
    }
}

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
