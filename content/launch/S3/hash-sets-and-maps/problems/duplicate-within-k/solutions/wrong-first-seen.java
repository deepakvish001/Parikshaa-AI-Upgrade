import java.io.*;
import java.util.*;

public class Main {
    // Bug: remembers where each pass was seen FIRST (putIfAbsent never overwrites). When a pass comes
    // 3 times, far apart and then close, it measures the gap from the oldest copy and misses the close pair.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken();
        int n = (int) st.nval;
        st.nextToken();
        int k = (int) st.nval;
        HashMap<Integer, Integer> first = new HashMap<>();
        for (int j = 0; j < n; j++) {
            st.nextToken();
            int v = (int) st.nval;
            int prev = first.getOrDefault(v, -1);
            if (prev != -1 && j - prev <= k) {
                System.out.print("YES\n" + (prev + 1) + " " + (j + 1) + "\n");
                return;
            }
            first.putIfAbsent(v, j);
        }
        System.out.print("NO\n");
    }
}
