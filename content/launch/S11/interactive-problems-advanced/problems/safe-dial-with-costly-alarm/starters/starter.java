import java.io.*;
import java.util.*;

public class Main {
    static long codeX = 0;
    static int costTrue = 0, costFalse = 0, spent = 0, limit = 0;

    static boolean ask(long y) {
        boolean answer = codeX <= y;
        spent += answer ? costTrue : costFalse;
        if (spent > limit) {
            System.out.println("Too many questions");
            System.exit(0);
        }
        return answer;
    }

    static long findCode(long n, int a, int b, int budget) {
        // TODO: your code here
        return 1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            costTrue = in.nextInt();
            costFalse = in.nextInt();
            limit = in.nextInt();
            codeX = in.nextLong();
            spent = 0;
            out.append(findCode(n, costTrue, costFalse, limit)).append('\n');
        }
        System.out.print(out);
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
