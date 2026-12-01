import java.io.*;
import java.util.*;

public class Main {
    // Bug: when a code leaves the window its count goes down, but a count of 0 stays in the map.
    // size() counts keys, so codes that left the window are still counted as present.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken();
        int n = (int) st.nval;
        st.nextToken();
        int k = (int) st.nval;
        int[] a = new int[n];
        for (int i = 0; i < n; i++) {
            st.nextToken();
            a[i] = (int) st.nval;
        }
        HashMap<Integer, Integer> cnt = new HashMap<>();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            cnt.merge(a[i], 1, Integer::sum);
            if (i >= k) cnt.merge(a[i - k], -1, Integer::sum);
            if (i >= k - 1) out.append(cnt.size()).append(i == n - 1 ? '\n' : ' ');
        }
        System.out.print(out);
    }
}
