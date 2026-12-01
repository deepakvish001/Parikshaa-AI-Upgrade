import java.io.*;
import java.util.*;

// Mistake: it walks the sorted keys from the start, the LOWEST score, so the lowest team gets rank 1.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        long[] key = new long[n];
        for (int i = 0; i < n; i++) key[i] = Long.parseLong(st.nextToken()) * n + i;
        Arrays.sort(key);
        int[] ans = new int[n];
        long prev = -1;
        int rank = 0;
        for (int t = 0; t < n; t++) {
            long score = key[t] / n;
            int i = (int) (key[t] % n);
            if (score != prev) {
                rank++;
                prev = score;
            }
            ans[i] = rank;
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) sb.append(' ');
            sb.append(ans[i]);
        }
        System.out.println(sb);
    }
}
