import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] a = new int[n + 1];
        for (int i = 1; i <= n; i++) a[i] = Integer.parseInt(st.nextToken());
        int ans = 0;
        for (int i = 1; i < n; i++) {
            if (a[i] > a[i + 1]) {
                ans = i;  // BUG: no break, so a later step down overwrites the first one
            }
        }
        System.out.println(ans);
    }
}
