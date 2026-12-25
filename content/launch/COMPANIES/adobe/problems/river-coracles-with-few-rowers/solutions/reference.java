import java.io.*;
import java.util.*;

public class Main {
    // rows[i] is 1 if person i can row. Return the number of coracles, or -1.
    static int fewestCoracles(int[] weight, int[] rows, int limit) {
        int n = weight.length, a = 0, b = 0;
        for (int r : rows) a += r;
        int[] rowers = new int[a];
        int[] others = new int[n - a];
        a = 0;
        for (int i = 0; i < n; i++) {
            if (rows[i] == 1) rowers[a++] = weight[i];
            else others[b++] = weight[i];
        }
        Arrays.sort(rowers);
        Arrays.sort(others);
        int[] fit = new int[n];
        int top = 0, j = 0;
        for (int k = b - 1; k >= 0; k--) {
            while (j < a && rowers[j] + others[k] <= limit) fit[top++] = rowers[j++];
            if (top == 0) return -1;
            top--;  // viz: carry
        }
        while (j < a) fit[top++] = rowers[j++];
        int low = 0, high = top - 1, pairs = 0;
        while (low < high) {
            if (fit[low] + fit[high] <= limit) {  // viz: pair
                pairs++;
                low++;
            }
            high--;
        }
        return n - b - pairs;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), limit = in.nextInt();
        int[] weight = new int[n];
        int[] rows = new int[n];
        for (int i = 0; i < n; i++) weight[i] = in.nextInt();
        for (int i = 0; i < n; i++) rows[i] = in.nextInt();
        System.out.println(fewestCoracles(weight, rows, limit));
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
