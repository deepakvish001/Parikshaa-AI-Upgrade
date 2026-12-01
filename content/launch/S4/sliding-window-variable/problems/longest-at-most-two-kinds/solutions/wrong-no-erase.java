import java.io.*;
import java.util.*;

// Mistake: lowers the count of the type that leaves but never removes a type whose count reaches
// 0. The map keeps 3 keys forever, so the while loop never sees 2 types again and pushes l past
// the end of the array.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] t = new int[n];
        for (int i = 0; i < n; i++) t[i] = Integer.parseInt(st.nextToken());
        HashMap<Integer, Integer> cnt = new HashMap<>();
        int best = 0, l = 0;
        for (int r = 0; r < n; r++) {
            cnt.merge(t[r], 1, Integer::sum);
            while (cnt.size() > 2) {
                cnt.merge(t[l], -1, Integer::sum);
                l++;
            }
            best = Math.max(best, r - l + 1);
        }
        System.out.println(best);
    }
}
