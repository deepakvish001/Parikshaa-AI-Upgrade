import java.io.*;
import java.util.*;

public class Main {
    // Wrong: walks the circle twice, but stores i - j, the difference of the diya numbers.
    // When the taller diya is across the start (i < j), the answer comes out negative.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StreamTokenizer in = new StreamTokenizer(br);
        in.nextToken();
        int t = (int) in.nval;
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            in.nextToken();
            int n = (int) in.nval;
            int[] h = new int[n];
            for (int i = 0; i < n; i++) {
                in.nextToken();
                h[i] = (int) in.nval;
            }
            int[] ans = new int[n];
            Arrays.fill(ans, -1);
            int[] st = new int[n];
            int top = -1;
            for (int k = 0; k < 2 * n; k++) {
                int i = k % n;
                while (top >= 0 && h[st[top]] < h[i]) {
                    int j = st[top--];
                    ans[j] = i - j;
                }
                if (k < n) st[++top] = i;
            }
            for (int i = 0; i < n; i++) out.append(ans[i]).append(i + 1 < n ? ' ' : '\n');
        }
        System.out.print(out);
    }
}
