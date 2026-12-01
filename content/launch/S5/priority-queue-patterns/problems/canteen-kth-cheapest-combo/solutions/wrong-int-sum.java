import java.io.*;
import java.util.*;

public class Main {
    // Wrong: prices fit in an int, so the combo price a[i] + b[j] is an int too.
    // But two prices near 1.5 * 10^9 add up past 2147483647 and wrap to a negative number.
    public static void main(String[] args) throws IOException {
        StreamTokenizer st = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        st.nextToken(); int n = (int) st.nval;
        st.nextToken(); int m = (int) st.nval;
        st.nextToken(); int k = (int) st.nval;
        int[] a = new int[n], b = new int[m];
        for (int i = 0; i < n; i++) { st.nextToken(); a[i] = (int) st.nval; }
        for (int j = 0; j < m; j++) { st.nextToken(); b[j] = (int) st.nval; }
        Arrays.sort(a);
        Arrays.sort(b);
        PriorityQueue<int[]> heap = new PriorityQueue<>((x, y) -> Integer.compare(x[0], y[0]));
        for (int i = 0; i < n && i < k; i++) heap.add(new int[] {a[i] + b[0], i, 0});
        int ans = -1;
        for (int taken = 1; taken <= k; taken++) {
            int[] top = heap.poll();
            ans = top[0];
            if (top[2] + 1 < m) heap.add(new int[] {a[top[1]] + b[top[2] + 1], top[1], top[2] + 1});
        }
        System.out.println(ans);
    }
}
