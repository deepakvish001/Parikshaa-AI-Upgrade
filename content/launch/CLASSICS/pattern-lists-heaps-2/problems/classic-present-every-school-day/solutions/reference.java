import java.io.*;
import java.util.*;

public class Main {
    // Each list is sorted and may repeat values. Return the values present in all of them.
    static List<Integer> commonValues(int[][] lists) {
        List<Integer> result = new ArrayList<>();
        for (int[] row : lists) {
            if (row.length == 0) return result;
        }
        int k = lists.length;
        int[] pos = new int[k];
        int target = lists[0][0], agree = 0, i = 0;
        while (true) {
            int[] row = lists[i];
            int p = pos[i];
            while (p < row.length && row[p] < target) p++;
            pos[i] = p;
            if (p == row.length) return result;
            int value = row[p];  // viz: look
            if (value == target) {
                agree++;
            } else {
                target = value;
                agree = 1;
            }
            if (agree == k) {
                result.add(target);  // viz: found
                target++;
                agree = 0;
            }
            i = (i + 1) % k;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        int[][] lists = new int[k][];
        for (int i = 0; i < k; i++) {
            int m = in.nextInt();
            lists[i] = new int[m];
            for (int j = 0; j < m; j++) lists[i][j] = in.nextInt();
        }
        List<Integer> result = commonValues(lists);
        System.out.println(result.size());
        StringBuilder out = new StringBuilder();
        for (int x : result) out.append(x).append(' ');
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
