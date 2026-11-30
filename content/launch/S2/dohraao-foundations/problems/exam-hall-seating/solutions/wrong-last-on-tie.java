import java.io.*;
import java.util.*;

public class Main {
    // Wrong: uses >= when comparing a row with the best, so on a tie the last row wins instead of the first.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int r = Integer.parseInt(st.nextToken()), c = Integer.parseInt(st.nextToken());
        long total = 0;
        int bestRow = 1, bestPairs = -1;
        for (int i = 0; i < r; i++) {
            String row = br.readLine().trim();
            int p = 0;
            for (int j = 0; j + 1 < c; j++)
                if (row.charAt(j) == 'S' && row.charAt(j + 1) == 'S') p++;
            total += p;
            if (p >= bestPairs) {
                bestPairs = p;
                bestRow = i + 1;
            }
        }
        System.out.println(total + " " + bestRow);
    }
}
