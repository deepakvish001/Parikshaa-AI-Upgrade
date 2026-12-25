import java.io.*;
import java.util.*;

public class Main {
    // rows[i] is the list of numbers on shelf i. Return them in reading order.
    static int[] diagonalOrder(int n, int[][] rows) {
        List<List<Integer>> slants = new ArrayList<>();
        int total = 0;
        for (int i = n - 1; i >= 0; i--) {
            for (int j = 0; j < rows[i].length; j++) {
                while (slants.size() <= i + j) slants.add(new ArrayList<>());
                slants.get(i + j).add(rows[i][j]);  // viz: drop
                total++;
            }
        }
        int[] order = new int[total];
        int at = 0;
        for (List<Integer> list : slants)
            for (int book : list) order[at++] = book;
        return order;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] rows = new int[n][];
        for (int i = 0; i < n; i++) {
            rows[i] = new int[in.nextInt()];
            for (int j = 0; j < rows[i].length; j++) rows[i][j] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int book : diagonalOrder(n, rows)) sb.append(book).append(' ');
        System.out.println(sb.toString().trim());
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
