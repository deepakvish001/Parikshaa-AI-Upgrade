import java.io.*;
import java.util.*;

// Mistake: it starts best at the first gap, p[1] - p[0]. That is fine for 2 or more poles, but with
// only 1 pole there is no p[1], and Java throws ArrayIndexOutOfBoundsException.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        long[] p = new long[n];
        for (int i = 0; i < n; i++) p[i] = Long.parseLong(st.nextToken());
        Arrays.sort(p);
        long best = p[1] - p[0];
        for (int i = 2; i < n; i++) {
            best = Math.max(best, p[i] - p[i - 1]);
        }
        System.out.println(best);
    }
}
