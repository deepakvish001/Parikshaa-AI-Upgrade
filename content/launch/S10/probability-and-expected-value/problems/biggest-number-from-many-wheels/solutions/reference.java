import java.io.*;
import java.util.*;

public class Main {
    static final long M = 998244353L;

    static long biggestPrize(int[][] wheels) {
        int n = wheels.length, top = 0;
        for (int[] wheel : wheels) top += wheel.length;
        int[][] events = new int[top][];
        int k = 0;
        for (int w = 0; w < n; w++)
            for (int x : wheels[w]) events[k++] = new int[] {x, w};
        Arrays.sort(events, (p, q) -> Integer.compare(p[0], q[0]));
        long[] inv = new long[top + 1];
        inv[1] = 1;
        for (int i = 2; i <= top; i++) inv[i] = (M - M / i) * inv[(int) (M % i)] % M;
        int[] seen = new int[n];
        int empty = n;
        long product = 1, before = 0, answer = 0;
        for (int[] event : events) {
            int v = event[0], w = event[1];
            if (seen[w] == 0) {
                empty--;
                product = product * inv[wheels[w].length] % M;
            } else {
                product = product * (seen[w] + 1) % M * inv[seen[w]] % M;
            }
            seen[w]++;
            long chance = empty == 0 ? product : 0;  // viz: chance
            answer = (answer + v * ((chance - before + M) % M)) % M;
            before = chance;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] wheels = new int[n][];
        for (int w = 0; w < n; w++) {
            wheels[w] = new int[in.nextInt()];
            for (int i = 0; i < wheels[w].length; i++) wheels[w][i] = in.nextInt();
        }
        System.out.println(biggestPrize(wheels));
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
