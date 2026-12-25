import java.io.*;
import java.util.*;

public class Main {
    // Return the points from k back to the tank (point 1).
    static List<Integer> valvePath(int k) {
        List<Integer> path = new ArrayList<>();
        while (k >= 1) {
            path.add(k);  // viz: up
            k /= 2;
        }
        return path;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        for (int point : valvePath(in.nextInt())) out.append(point).append(' ');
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
