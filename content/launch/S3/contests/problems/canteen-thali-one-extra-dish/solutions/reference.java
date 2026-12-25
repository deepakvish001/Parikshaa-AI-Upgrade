import java.io.*;
import java.util.*;

public class Main {
    static long extraDishPairs(int n, int k, String[] slips) {
        HashMap<String, Integer> count = new HashMap<>();
        for (String slip : slips) count.merge(slip, 1, Integer::sum);
        long total = 0;
        for (String slip : slips) {
            char[] box = slip.toCharArray();
            for (int i = 0; i < k; i++) {
                char dish = box[i];
                if (dish == '.') continue;
                box[i] = '.';
                total += count.getOrDefault(new String(box), 0);  // viz: look
                box[i] = dish;
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        String[] slips = new String[n];
        for (int i = 0; i < n; i++) slips[i] = in.next();
        System.out.println(extraDishPairs(n, k, slips));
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
