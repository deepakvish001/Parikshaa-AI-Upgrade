import java.io.*;
import java.util.*;

public class Main {
    static long bestTotal(int[] values, int[] labels, int m, int c) {
        int n = values.length;
        int[][] books = new int[n][];
        for (int i = 0; i < n; i++) books[i] = new int[] {values[i], labels[i]};
        Arrays.sort(books, (a, b) -> Integer.compare(b[0], a[0]));
        Map<Integer, Integer> used = new HashMap<>();
        long total = 0;
        int picked = 0;
        for (int[] book : books) {
            int have = used.getOrDefault(book[1], 0);
            if (have < c) {  // viz: look
                used.put(book[1], have + 1);
                total += book[0];
                if (++picked == m) break;
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int c = in.nextInt();
        int[] values = new int[n];
        int[] labels = new int[n];
        for (int i = 0; i < n; i++) values[i] = in.nextInt();
        for (int i = 0; i < n; i++) labels[i] = in.nextInt();
        System.out.println(bestTotal(values, labels, m, c));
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
