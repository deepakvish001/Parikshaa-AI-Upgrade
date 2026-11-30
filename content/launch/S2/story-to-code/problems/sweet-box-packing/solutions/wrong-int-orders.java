import java.io.*;
import java.util.*;

public class Main {
    // Wrong: reads the orders as int. An order of 10^18 sweets does not fit in an int,
    // so Integer.parseInt throws NumberFormatException and the program crashes.
    static String packOrder(int n) {
        int dozen = n / 12;
        int rest = n % 12;
        int half = rest / 6;
        int single = rest % 6;
        return dozen + " " + half + " " + single + " " + (dozen + half + single);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        int[] orders = new int[t];
        for (int i = 0; i < t; i++) orders[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) out.append(packOrder(orders[i])).append('\n');
        System.out.print(out);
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
