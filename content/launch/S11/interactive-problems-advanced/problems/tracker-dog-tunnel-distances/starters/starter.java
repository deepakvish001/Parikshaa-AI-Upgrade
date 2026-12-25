import java.io.*;
import java.util.*;

public class Main {
    static int[] up;
    static int secretRoom = 1, used = 0, limit = 0;

    static int ask(int v) {
        if (++used > limit) {
            System.out.println("Too many questions");
            System.exit(0);
        }
        int a = v, b = secretRoom, steps = 0;
        while (a != b) {
            if (a > b) a = up[a];
            else b = up[b];
            steps++;
        }
        return steps;
    }

    static int findRoom(int n, int[] parent) {
        // TODO: your code here
        return 1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        secretRoom = in.nextInt();
        up = new int[n + 1];
        for (int i = 2; i <= n; i++) up[i] = in.nextInt();
        limit = 32 - Integer.numberOfLeadingZeros(n);
        System.out.println(findRoom(n, up));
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
