import java.io.*;
import java.util.*;

// Pairs the dancers in the order they stand in the input: 1 with 2, 3 with 4, and so on.
// It forgets to sort first, so 2 dancers of similar height may end up in different pairs.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken();
        int t = (int) st.nval;
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            st.nextToken();
            int n = (int) st.nval;
            int[] h = new int[2 * n];
            for (int i = 0; i < 2 * n; i++) {
                st.nextToken();
                h[i] = (int) st.nval;
            }
            int best = 0;
            for (int i = 0; i < 2 * n; i += 2) best = Math.max(best, Math.abs(h[i + 1] - h[i]));
            out.append(best).append('\n');
        }
        System.out.print(out);
    }
}
