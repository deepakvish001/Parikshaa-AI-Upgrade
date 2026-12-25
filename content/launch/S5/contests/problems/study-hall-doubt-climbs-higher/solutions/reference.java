import java.io.*;
import java.util.*;

public class Main {
    // m[0..n-1] are the marks of seats 1..n. Return n seat numbers.
    static int[] doubtSolvers(int n, int[] m) {
        int[] left = new int[n], right = new int[n], stack = new int[n];
        int top = 0;
        for (int i = 0; i < n; i++) {
            while (top > 0 && m[stack[top - 1]] <= m[i]) top--;
            left[i] = top > 0 ? stack[top - 1] : -1;
            stack[top++] = i;
        }
        top = 0;
        for (int i = n - 1; i >= 0; i--) {
            while (top > 0 && m[stack[top - 1]] <= m[i]) top--;
            right[i] = top > 0 ? stack[top - 1] : -1;
            stack[top++] = i;
        }
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (x, y) -> Integer.compare(m[y], m[x]));
        int[] solver = new int[n];
        for (int i : order) {
            int a = left[i], b = right[i], asked = a;
            if (a < 0 || (b >= 0 && (b - i < i - a || (b - i == i - a && m[b] > m[a])))) asked = b;
            solver[i] = asked < 0 ? i + 1 : solver[asked];  // viz: solve
        }
        return solver;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] m = new int[n];
        for (int i = 0; i < n; i++) m[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int seat : doubtSolvers(n, m)) out.append(seat).append(' ');
        System.out.println(out.toString().trim());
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
