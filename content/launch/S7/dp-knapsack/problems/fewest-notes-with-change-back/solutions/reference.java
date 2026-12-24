import java.io.*;
import java.util.*;

public class Main {
    static int fewestNotes(int n, int x, int[] value) {
        int big = 0;
        for (int v : value) big = Math.max(big, v);
        int back = big * big, limit = x + back, none = 1000000000;
        int[] fewest = new int[limit + 1];
        Arrays.fill(fewest, none);
        fewest[0] = 0;
        for (int v : value) {
            for (int s = v; s <= limit; s++) {
                if (fewest[s - v] + 1 < fewest[s]) fewest[s] = fewest[s - v] + 1;
            }
            int now = fewest[x];  // viz: value
        }
        int answer = none;
        for (int r = 0; r <= back; r++) {
            if (fewest[x + r] < none && fewest[r] < none && fewest[x + r] + fewest[r] < answer) {
                answer = fewest[x + r] + fewest[r];  // viz: change
            }
        }
        return answer < none ? answer : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int x = in.nextInt();
        int[] value = new int[n];
        for (int i = 0; i < n; i++) value[i] = in.nextInt();
        System.out.println(fewestNotes(n, x, value));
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
