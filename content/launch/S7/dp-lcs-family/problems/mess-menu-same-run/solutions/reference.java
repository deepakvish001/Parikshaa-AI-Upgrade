import java.io.*;
import java.util.*;

public class Main {
    static int[] sameRun(String a, String b) {
        int best = 0, start = 0;
        int[] row = new int[b.length() + 1];
        for (int i = 1; i <= a.length(); i++) {
            for (int j = b.length(); j >= 1; j--) {
                row[j] = 0;
                if (a.charAt(i - 1) == b.charAt(j - 1)) {
                    row[j] = row[j - 1] + 1;  // viz: match
                    if (row[j] > best) {
                        best = row[j];
                        start = i - row[j] + 1;
                    }
                }
            }
        }
        return new int[] {best, start};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String a = in.next();
        String b = in.next();
        int[] answer = sameRun(a, b);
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
