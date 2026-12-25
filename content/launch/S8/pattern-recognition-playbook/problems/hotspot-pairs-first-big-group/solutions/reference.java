import java.io.*;
import java.util.*;

public class Main {
    static int lead(int[] boss, int x) {
        while (boss[x] != x) {
            boss[x] = boss[boss[x]];
            x = boss[x];
        }
        return x;
    }

    // links holds {u, v}. Return the 1-based number of the first good link, or -1.
    static int firstBig(int n, int k, int[][] links) {
        int[] boss = new int[n + 1];
        int[] people = new int[n + 1];
        for (int i = 0; i <= n; i++) {
            boss[i] = i;
            people[i] = 1;
        }
        for (int i = 0; i < links.length; i++) {
            int a = lead(boss, links[i][0]), b = lead(boss, links[i][1]);
            if (a != b) {  // viz: link
                if (people[a] < people[b]) {
                    int t = a;
                    a = b;
                    b = t;
                }
                boss[b] = a;
                people[a] += people[b];  // viz: join
                if (people[a] >= k) return i + 1;
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int k = in.nextInt();
        int[][] links = new int[m][2];
        for (int i = 0; i < m; i++) {
            links[i][0] = in.nextInt();
            links[i][1] = in.nextInt();
        }
        System.out.println(firstBig(n, k, links));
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
