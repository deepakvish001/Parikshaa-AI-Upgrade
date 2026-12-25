import java.io.*;
import java.util.*;

public class Main {
    static String hidden;
    static int asked;

    static int ask(List<Integer> group) {
        if (++asked > 256) {
            System.out.println("Too many questions");
            System.exit(0);
        }
        boolean[] seen = new boolean[hidden.length() + 1];
        int kings = 0;
        for (int box : group) {
            if (!seen[box] && hidden.charAt(box - 1) == '1') kings++;
            seen[box] = true;
        }
        return kings;
    }

    // Return a string of n characters, 1 for a king. Call ask(list of box numbers) at most 256 times.
    static String findKings(int n) {
        // TODO: your code here
        return "0".repeat(n);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        hidden = in.next();
        System.out.println(findKings(n));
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
