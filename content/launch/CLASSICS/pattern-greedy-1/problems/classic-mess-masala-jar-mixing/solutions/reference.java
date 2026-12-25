import java.io.*;
import java.util.*;

public class Main {
    static boolean canReach(int[][] jars, int[] target) {
        int a = 0, b = 0, c = 0;
        for (int[] jar : jars) {
            if (jar[0] <= target[0] && jar[1] <= target[1] && jar[2] <= target[2]) {  // viz: jar
                a = Math.max(a, jar[0]);
                b = Math.max(b, jar[1]);
                c = Math.max(c, jar[2]);
            }
        }
        return a == target[0] && b == target[1] && c == target[2];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] target = {in.nextInt(), in.nextInt(), in.nextInt()};
        int[][] jars = new int[n][3];
        for (int i = 0; i < n; i++) {
            for (int k = 0; k < 3; k++) jars[i][k] = in.nextInt();
        }
        System.out.println(canReach(jars, target) ? "YES" : "NO");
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
