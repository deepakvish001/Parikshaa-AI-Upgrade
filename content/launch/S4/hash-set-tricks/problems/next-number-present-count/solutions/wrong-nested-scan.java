import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(st.nextToken());
        // Mistake: no set. For every student it scans the whole list for room a[i] + 1, so when
        // no next room is taken this costs n * n = 10^10 comparisons for n = 10^5.
        int count = 0;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                if (a[j] == a[i] + 1) {
                    count++;
                    break;
                }
            }
        }
        System.out.println(count);
    }
}
