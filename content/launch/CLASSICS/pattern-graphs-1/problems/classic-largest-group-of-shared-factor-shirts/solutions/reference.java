import java.io.*;
import java.util.*;

public class Main {
    static int[] parent;

    static int root(int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    static int largestGroup(int[] numbers) {
        int top = 1;
        for (int x : numbers) top = Math.max(top, x);
        int[] spf = new int[top + 1];
        parent = new int[top + 1];
        for (int i = 0; i <= top; i++) parent[i] = i;
        for (int i = 2; i <= top; i++)
            if (spf[i] == 0)
                for (int j = i; j <= top; j += i)
                    if (spf[j] == 0) spf[j] = i;
        for (int x : numbers) {
            int rest = x;
            while (rest > 1) {
                int p = spf[rest];
                int a = root(p);
                parent[a] = root(spf[x]);
                while (rest % p == 0) rest /= p;
            }
        }
        int[] players = new int[top + 1];
        int best = 1;
        for (int x : numbers) {
            if (x > 1) {
                int head = root(spf[x]);
                players[head]++;  // viz: count
                if (players[head] > best) best = players[head];
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) numbers[i] = in.nextInt();
        System.out.println(largestGroup(numbers));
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
