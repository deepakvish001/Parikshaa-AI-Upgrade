import java.io.*;
import java.util.*;

public class Main {
    // Wrong: one day's profit fits in int, so it keeps the total in int too,
    // and the total overflows once it passes about 2.1 * 10^9.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        int[] cost = new int[n], earn = new int[n];
        StringTokenizer st = new StringTokenizer(br.readLine());
        for (int i = 0; i < n; i++) cost[i] = Integer.parseInt(st.nextToken());
        st = new StringTokenizer(br.readLine());
        for (int i = 0; i < n; i++) earn[i] = Integer.parseInt(st.nextToken());
        int total = 0, best = 0, longest = 0, run = 0;
        for (int i = 0; i < n; i++) {
            int p = earn[i] - cost[i];
            total += p;
            if (p > earn[best] - cost[best]) best = i;
            run = p > 0 ? run + 1 : 0;
            if (run > longest) longest = run;
        }
        System.out.println(total + " " + (best + 1) + " " + longest);
    }
}
