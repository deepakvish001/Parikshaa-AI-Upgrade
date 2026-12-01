import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        int[] key = new int[n + 1];
        for (int r = 1; r <= n; r++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            key[r] = Integer.parseInt(st.nextToken());
        }
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] p = new int[n + 1];
        for (int x = 1; x <= n; x++) p[x] = Integer.parseInt(st.nextToken());
        String answer = "YES";
        for (int x = 1; x < n; x++) {
            if (key[p[x]] >= key[p[x + 1]]) {  // BUG: equal keys are allowed in a sorted order
                answer = "NO NOT_SORTED";
                break;
            }
        }
        if (answer.equals("YES")) {
            for (int x = 1; x < n; x++) {
                if (key[p[x]] == key[p[x + 1]] && p[x] > p[x + 1]) {
                    answer = "NO NOT_STABLE";
                    break;
                }
            }
        }
        System.out.println(answer);
    }
}
