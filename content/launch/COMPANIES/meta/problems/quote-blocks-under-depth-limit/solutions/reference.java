import java.io.*;
import java.util.*;

public class Main {
    static int fewestDeletes(String s, int k) {
        int openBlocks = 0, removed = 0;
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);  // viz: look
            if (c == '(') {
                if (openBlocks < k) openBlocks++;
                else removed++;
            } else if (c == ')') {
                if (openBlocks > 0) openBlocks--;
                else removed++;
            }
        }
        return removed + openBlocks;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        System.out.println(fewestDeletes(in.next(), k));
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
