import java.io.*;
import java.util.*;

// Correct answers, but too slow: every window is counted again from scratch. With n = 2 * 10^5
// and k = 10^5 that is about 10^5 windows of 10^5 planks, 10^10 checks.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), k = Integer.parseInt(st.nextToken());
        String s = br.readLine().trim();
        int best = Integer.MAX_VALUE;
        for (int start = 0; start + k <= n; start++) {
            int w = 0;
            for (int j = start; j < start + k; j++)
                if (s.charAt(j) == 'W') w++;
            if (w < best) best = w;
        }
        System.out.println(best);
    }
}
