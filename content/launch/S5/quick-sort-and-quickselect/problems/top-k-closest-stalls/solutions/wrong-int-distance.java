import java.io.*;
import java.util.*;

public class Main {
    // Wrong: computes the distance as an int, Math.abs(p - h). When the stall and home are on
    // opposite far ends of the road, p - h passes 2147483647 and wraps to a negative number, so a
    // stall 3 * 10^9 away looks only about 1.3 * 10^9 away and is picked as "close".
    public static void main(String[] args) throws IOException {
        StreamTokenizer st = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        st.nextToken();
        int n = (int) st.nval;
        st.nextToken();
        int h = (int) st.nval;
        st.nextToken();
        int k = (int) st.nval;
        int[] p = new int[n];
        for (int i = 0; i < n; i++) { st.nextToken(); p[i] = (int) st.nval; }
        Integer[] ord = new Integer[n];
        for (int i = 0; i < n; i++) ord[i] = i;
        Arrays.sort(ord, (x, y) -> {
            int dx = Math.abs(p[x] - h), dy = Math.abs(p[y] - h);
            return dx != dy ? Integer.compare(dx, dy) : Integer.compare(p[x], p[y]);
        });
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < k; i++) {
            if (i > 0) out.append(' ');
            out.append(p[ord[i]]);
        }
        System.out.println(out);
    }
}
