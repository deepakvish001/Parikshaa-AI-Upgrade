import java.io.*;
import java.util.*;

// WRONG: the right greedy, but the running total is an int. Past 2147483647 it wraps to a
// negative number, so the check "total + price <= B" keeps passing and too many gifts are taken.
public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer st = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in), 1 << 16));
        st.nextToken();
        int t = (int) st.nval;
        StringBuilder out = new StringBuilder();
        for (int tc = 0; tc < t; tc++) {
            st.nextToken();
            int n = (int) st.nval;
            st.nextToken();
            long B = (long) st.nval;
            int[] p = new int[n];
            Integer[] order = new Integer[n];
            for (int i = 0; i < n; i++) { st.nextToken(); p[i] = (int) st.nval; order[i] = i; }
            Arrays.sort(order, (x, y) -> p[x] != p[y] ? Integer.compare(p[x], p[y]) : Integer.compare(x, y));
            int total = 0;
            int k = 0;
            while (k < n && total + p[order[k]] <= B) {
                total += p[order[k]];
                k++;
            }
            int[] chosen = new int[k];
            for (int j = 0; j < k; j++) chosen[j] = order[j];
            Arrays.sort(chosen);
            out.append(k);
            for (int x : chosen) out.append(' ').append(x + 1);
            out.append('\n');
        }
        System.out.print(out);
    }
}
