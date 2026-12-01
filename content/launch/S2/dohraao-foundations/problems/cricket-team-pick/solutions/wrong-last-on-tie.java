import java.io.*;
import java.util.*;

public class Main {
    // Wrong: compares with >=, so on every tie the later player replaces the earlier one and the last of equal players is printed.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = Integer.parseInt(br.readLine().trim());
            String bat = "", bowl = "NONE", allr = "";
            int bestRuns = -1, bestWk = 0, bestScore = -1;
            for (int i = 0; i < n; i++) {
                StringTokenizer st = new StringTokenizer(br.readLine());
                String name = st.nextToken();
                int runs = Integer.parseInt(st.nextToken()), wk = Integer.parseInt(st.nextToken());
                if (runs >= bestRuns) { bestRuns = runs; bat = name; }
                if (wk > 0 && wk >= bestWk) { bestWk = wk; bowl = name; }
                if (runs + 20 * wk >= bestScore) { bestScore = runs + 20 * wk; allr = name; }
            }
            out.append(bat).append(' ').append(bowl).append(' ').append(allr).append('\n');
        }
        System.out.print(out);
    }
}
