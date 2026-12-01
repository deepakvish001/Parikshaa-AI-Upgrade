import java.io.*;
import java.util.*;

public class Main {
    // Wrong: no bar of height 0 after the last column, so the bars still on the stack at the
    // end of a row are never measured. A rectangle that touches the right wall can be missed.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer tk = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(tk.nextToken());
        int m = Integer.parseInt(tk.nextToken());
        int[] height = new int[m];
        int[] st = new int[m];
        long best = 0;
        for (int r = 0; r < n; r++) {
            String row = br.readLine().trim();
            for (int c = 0; c < m; c++) height[c] = row.charAt(c) == '.' ? height[c] + 1 : 0;
            int sp = -1;
            for (int j = 0; j < m; j++) {
                while (sp >= 0 && height[st[sp]] >= height[j]) {
                    int top = st[sp--];
                    int left = sp >= 0 ? st[sp] : -1;
                    best = Math.max(best, (long) height[top] * (j - left - 1));
                }
                st[++sp] = j;
            }
        }
        System.out.println(best);
    }
}
