import java.io.*;
import java.util.*;

public class Main {
    static void drop(TreeMap<Integer, Integer> all, int value) {
        if (all.merge(value, -1, Integer::sum) == 0) all.remove(value);
    }

    // w holds n weights. Return {length, start}, start counted from 1.
    static int[] longestEven(int n, int d, int[] w) {
        TreeMap<Integer, Integer> all = new TreeMap<>();
        int left = 0, best = 0, start = 0;
        for (int right = 0; right < n; right++) {
            all.merge(w[right], 1, Integer::sum);  // viz: add
            while (right - left >= 2) {
                int mn1 = all.firstKey(), mx1 = all.lastKey();
                int mn2 = all.get(mn1) > 1 ? mn1 : all.higherKey(mn1);
                int mx2 = all.get(mx1) > 1 ? mx1 : all.lowerKey(mx1);
                if (mx2 - mn1 <= d || mx1 - mn2 <= d) break;
                drop(all, w[left]);
                left++;
            }
            if (right - left + 1 > best) {
                best = right - left + 1;
                start = left + 1;
            }
        }
        return new int[] {best, start};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int d = in.nextInt();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        int[] answer = longestEven(n, d, w);
        System.out.println(answer[0] + " " + answer[1]);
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
