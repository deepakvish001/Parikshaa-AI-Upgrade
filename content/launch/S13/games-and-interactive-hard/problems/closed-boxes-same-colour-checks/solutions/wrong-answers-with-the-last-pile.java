import java.io.*;
import java.util.*;

public class Main {
    static String hidden;
    static int limit, asked;

    static boolean ask(int i, int j) {
        if (++asked > limit) {
            System.out.println("Too many questions");
            System.exit(0);
        }
        return hidden.charAt(i - 1) == hidden.charAt(j - 1);
    }

    // Return a box of the more frequent colour, or 0. Use ask(i, j) at most q times.
    static int majorityBox(int n, int q) {
        int[] boxOf = new int[40], sizeOf = new int[40];  // the piles, sizes go down
        int piles = 0;
        for (int box = 1; box <= n; box++) {
            int first = box, size = 1;  // viz: take
            while (piles > 0 && sizeOf[piles - 1] == size) {
                piles--;
                if (!ask(boxOf[piles], first)) {
                    size = 0;
                    break;
                }
                size *= 2;
            }
            if (size > 0) {
                boxOf[piles] = first;
                sizeOf[piles++] = size;
            }
        }
        return piles == 0 ? 0 : boxOf[piles - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        limit = in.nextInt();
        hidden = in.next();
        System.out.println(majorityBox(n, limit));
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
