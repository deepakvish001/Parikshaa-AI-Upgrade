import java.io.*;
import java.util.*;

public class Main {
    // Wrong: checks the lowest price before day k instead of the lowest price before the peak j.
    // In 5 1 3 the low 1 comes after the peak 5, so there is no pattern, but it answers 3.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StreamTokenizer in = new StreamTokenizer(br);
        in.nextToken();
        int t = (int) in.nval;
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            in.nextToken();
            int n = (int) in.nval;
            int[] a = new int[n];
            for (int i = 0; i < n; i++) {
                in.nextToken();
                a[i] = (int) in.nval;
            }
            int[] st = new int[n];
            int top = -1;
            int lowest = Integer.MAX_VALUE;
            int ans = -1;
            for (int k = 0; k < n && ans == -1; k++) {
                while (top >= 0 && a[st[top]] <= a[k]) top--;
                if (top >= 0 && lowest < a[k]) ans = k + 1;
                st[++top] = k;
                lowest = Math.min(lowest, a[k]);
            }
            out.append(ans).append('\n');
        }
        System.out.print(out);
    }
}
