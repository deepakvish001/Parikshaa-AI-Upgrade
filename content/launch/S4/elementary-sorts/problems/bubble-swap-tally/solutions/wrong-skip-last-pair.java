import java.io.*;
import java.util.*;

public class Main {
    // Bug: the inner loop stops one pair too early (j < end - 1), so the last neighbour pair of every pass is never
    // compared. The bangle at the far end can stay out of place, and its swaps are never counted.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(st.nextToken());
        int swaps = 0;
        int end = n - 1;
        while (true) {
            boolean swapped = false;
            for (int j = 0; j < end - 1; j++) {
                if (a[j] > a[j + 1]) {
                    int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
                    swaps++;
                    swapped = true;
                }
            }
            if (!swapped) break;
            end--;
        }
        System.out.println(swaps);
    }
}
