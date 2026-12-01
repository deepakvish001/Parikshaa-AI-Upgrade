import java.io.*;
import java.util.*;

public class Main {
    // Wrong: counts only the shorter students it pops, and forgets the first student who is
    // at least as tall: that student is seen too (the view stops after him, not before).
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
            int[] st = new int[n];
            int top = -1;
            for (int i = n - 1; i >= 0; i--) {
                int seen = 0;
                while (top >= 0 && h[st[top]] < h[i]) {
                    top--;
                    seen++;
                }
                if (top >= 0 && h[st[top]] == h[i]) top--;
                ans[i] = seen;
                st[++top] = i;
            }
            for (int i = 0; i < n; i++) out.append(ans[i]).append(i + 1 < n ? ' ' : '\n');
        }
        System.out.print(out);
    }
}
