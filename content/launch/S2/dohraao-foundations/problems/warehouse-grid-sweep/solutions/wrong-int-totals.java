import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), m = Integer.parseInt(st.nextToken());
        // Wrong: the totals are int, so three cells of 10^9 already wrap past 2^31 - 1.
        int[] rowTotal = new int[n + 1];
        int[] colTotal = new int[m + 1];
        for (int i = 1; i <= n; i++) {
            st = new StringTokenizer(br.readLine());
            for (int j = 1; j <= m; j++) {
                int x = Integer.parseInt(st.nextToken());
                rowTotal[i] += x;
                colTotal[j] += x;
            }
        }
        int q = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            st = new StringTokenizer(br.readLine());
            String kind = st.nextToken();
            int idx = Integer.parseInt(st.nextToken());
            out.append(kind.equals("R") ? rowTotal[idx] : colTotal[idx]).append('\n');
        }
        System.out.print(out);
    }
}
