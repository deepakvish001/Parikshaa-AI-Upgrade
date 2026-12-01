import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] key = new int[n + 1];  // key[r] = key of record r (1-based); the names do not matter for the check
        for (int r = 1; r <= n; r++) {
            key[r] = in.nextInt();
            in.next();  // the name
        }
        int[] p = new int[n + 1];  // the claimed order, record numbers, p[1..n]
        for (int x = 1; x <= n; x++) p[x] = in.nextInt();
        String answer = "YES";
        // Check 1, sorted: every neighbour pair must have key[p[x]] <= key[p[x + 1]]. NOT_SORTED wins, so it goes first.
        for (int x = 1; x < n; x++) {
            if (key[p[x]] > key[p[x + 1]]) {  // viz: pair
                answer = "NO NOT_SORTED";
                break;
            }
        }
        // Check 2, stable: equal keys are now next to each other, so only neighbours with equal keys
        // need their record numbers in increasing (input) order.
        if (answer.equals("YES")) {
            for (int x = 1; x < n; x++) {
                if (key[p[x]] == key[p[x + 1]]) {
                    if (p[x] > p[x + 1]) {  // viz: tie
                        answer = "NO NOT_STABLE";  // viz: unstable
                        break;
                    }
                }
            }
        }
        System.out.println(answer);  // viz: verdict
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
