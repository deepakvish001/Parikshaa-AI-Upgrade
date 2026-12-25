import java.io.*;
import java.util.*;

public class Main {
    static char turn(char c, int k) {
        if (c >= 'a' && c <= 'z') return (char) ('a' + Math.floorMod(c - 'a' + k, 26));
        if (c >= 'A' && c <= 'Z') return (char) ('A' + Math.floorMod(c - 'A' + k, 26));
        if (c >= '0' && c <= '9') return (char) ('0' + (c - '0' + Math.floorMod(k, 26)) % 10);
        return c;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        String code = in.next();
        StringBuilder out = new StringBuilder();
        for (char c : code.toCharArray()) out.append(turn(c, k));
        System.out.println(out);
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
