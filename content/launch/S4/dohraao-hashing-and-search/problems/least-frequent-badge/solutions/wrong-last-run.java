import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] b = new int[n];
        for (int i = 0; i < n; i++) b[i] = Integer.parseInt(st.nextToken());
        Arrays.sort(b);
        // Mistake: a run is closed only when a different badge follows it,
        // so the last run (the largest badge) is never compared.
        int best = 0, bestCount = n + 1, run = 1;
        for (int i = 1; i < n; i++) {
            if (b[i] == b[i - 1]) {
                run++;
            } else {
                if (run < bestCount) {
                    best = b[i - 1];
                    bestCount = run;
                }
                run = 1;
            }
        }
        System.out.println(best + " " + bestCount);
    }
}
