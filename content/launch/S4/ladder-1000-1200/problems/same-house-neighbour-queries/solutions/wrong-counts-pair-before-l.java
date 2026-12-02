import java.io.*;
import java.util.*;

// Mistake: files each pair under its right student (student i matches student i - 1) and answers
// pre[r] - pre[l - 1]. That also counts the pair (l - 1, l), whose left student is outside l..r.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String s = br.readLine().trim();
        int n = s.length();
        int q = Integer.parseInt(br.readLine().trim());
        int[] pre = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            int same = (i >= 2 && s.charAt(i - 1) == s.charAt(i - 2)) ? 1 : 0;
            pre[i] = pre[i - 1] + same;
        }
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int l = Integer.parseInt(st.nextToken()), r = Integer.parseInt(st.nextToken());
            out.append(pre[r] - pre[l - 1]).append('\n');
        }
        System.out.print(out);
    }
}
