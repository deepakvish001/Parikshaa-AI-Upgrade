import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the distance is an int. When a house and the stop are on opposite sides,
    // h - T can pass 2147483647 and wrap to a negative number, so a far student looks close.
    public static void main(String[] args) throws IOException {
        StreamTokenizer st = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        st.nextToken(); int n = (int) st.nval;
        st.nextToken(); int k = (int) st.nval;
        st.nextToken(); int T = (int) st.nval;
        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> {
            if (a[0] != b[0]) return Integer.compare(b[0], a[0]);
            return Integer.compare(b[1], a[1]);
        });
        for (int i = 0; i < n; i++) {
            st.nextToken();
            int x = (int) st.nval;
            int d = Math.abs(x - T);
            heap.add(new int[] {d, i + 1});
            if (heap.size() > k) heap.poll();
        }
        int[] ans = new int[heap.size()];
        for (int j = ans.length - 1; j >= 0; j--) ans[j] = heap.poll()[1];
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < ans.length; j++) {
            if (j > 0) out.append(' ');
            out.append(ans[j]);
        }
        System.out.println(out);
    }
}
