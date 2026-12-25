import java.io.*;
import java.util.*;

public class Main {
    static void build(int n, int d, int opened, int closed, char[] path, List<String> records) {
        if (closed == n) {
            records.add(new String(path));  // viz: save
            return;
        }
        if (opened < n && opened - closed < d) {
            path[opened + closed] = '(';  // viz: open
            build(n, d, opened + 1, closed, path, records);
        }
        if (closed < opened) {
            path[opened + closed] = ')';
            build(n, d, opened, closed + 1, path, records);
        }
    }

    // Return all balanced strings of n pairs with depth at most d, in dictionary order.
    static List<String> bracketOrders(int n, int d) {
        List<String> records = new ArrayList<>();
        build(n, d, 0, 0, new char[2 * n], records);
        return records;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int d = in.nextInt();
        System.out.println(String.join("\n", bracketOrders(n, d)));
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
