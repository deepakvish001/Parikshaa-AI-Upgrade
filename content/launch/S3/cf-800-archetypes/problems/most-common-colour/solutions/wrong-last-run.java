import java.io.*;
import java.util.*;

// WRONG: sorts and counts runs, but a run is only checked when the next colour differs.
// The last run is never checked, so when the most common colour is the largest value it is missed.
public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer st = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in), 1 << 16));
        st.nextToken();
        int t = (int) st.nval;
        StringBuilder out = new StringBuilder();
        for (int tc = 0; tc < t; tc++) {
            st.nextToken();
            int n = (int) st.nval;
            int[] c = new int[n];
            for (int i = 0; i < n; i++) { st.nextToken(); c[i] = (int) st.nval; }
            Arrays.sort(c);
            int top = 0, ways = 0, run = 1;
            for (int i = 1; i < n; i++) {
                if (c[i] == c[i - 1]) {
                    run++;
                } else {
                    if (run > top) { top = run; ways = 1; }
                    else if (run == top) ways++;
                    run = 1;
                }
            }
            out.append(n - top).append(' ').append(ways).append('\n');
        }
        System.out.print(out);
    }
}
