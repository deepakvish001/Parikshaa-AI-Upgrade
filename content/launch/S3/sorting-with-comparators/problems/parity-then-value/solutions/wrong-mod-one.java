import java.io.*;
import java.util.*;

public class Main {
    // Bug: the odd test is x % 2 == 1. In Java -3 % 2 is -1, so every negative odd number is
    // taken as even and lands among the evens, in ascending order.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        Integer[] vals = new Integer[n];
        for (int i = 0; i < n; i++) vals[i] = Integer.parseInt(st.nextToken());
        Arrays.sort(vals, (x, y) -> {
            boolean ox = x % 2 == 1, oy = y % 2 == 1;
            if (ox != oy) return ox ? 1 : -1;
            if (!ox) return Integer.compare(x, y);
            return Integer.compare(y, x);
        });
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < n; k++) {
            if (k > 0) out.append(' ');
            out.append(vals[k]);
        }
        System.out.println(out);
    }
}
