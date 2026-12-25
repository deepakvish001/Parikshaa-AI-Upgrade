import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        String word = in.next();
        int a = 0, b = 0;
        for (int i = 0; i < word.length(); i++) {
            if (word.charAt(i) == 'A') a++;
            else b++;
            if (Math.max(a, b) >= k && Math.abs(a - b) >= 2) break;  // viz: rally
        }
        System.out.println(a + " " + b);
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
