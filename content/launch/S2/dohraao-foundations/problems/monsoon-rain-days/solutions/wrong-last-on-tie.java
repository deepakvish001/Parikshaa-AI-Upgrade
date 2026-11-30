import java.io.*;
import java.util.*;

public class Main {
    // Wrong: uses >= when comparing with the best, so on a tie the later streak wins instead of the first.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = Integer.parseInt(br.readLine().trim());
            StringTokenizer st = new StringTokenizer(br.readLine());
            int bestLen = 0, bestStart = 0, curLen = 0, curStart = 0;
            for (int i = 0; i < n; i++) {
                int r = Integer.parseInt(st.nextToken());
                if (r > 0) {
                    if (curLen == 0) curStart = i + 1;
                    curLen++;
                    if (curLen >= bestLen) {
                        bestLen = curLen;
                        bestStart = curStart;
                    }
                } else {
                    curLen = 0;
                }
            }
            out.append(bestLen).append(' ').append(bestStart).append('\n');
        }
        System.out.print(out);
    }
}
