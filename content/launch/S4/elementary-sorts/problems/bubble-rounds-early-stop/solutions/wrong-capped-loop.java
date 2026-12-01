import java.io.*;
import java.util.*;

public class Main {
    // Bug: the textbook loop for (i = 0; i < n - 1; i++) with a break on no swap. When n - 1 passes are needed
    // just to sort (the shortest child at the end), the loop ends before the last checking pass runs, so it
    // prints n - 1 instead of n.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = Integer.parseInt(st.nextToken());
        int passes = 0;
        for (int i = 0; i < n - 1; i++) {
            passes++;
            boolean swapped = false;
            for (int j = 0; j < n - 1 - i; j++) {
                if (h[j] > h[j + 1]) {
                    int t = h[j]; h[j] = h[j + 1]; h[j + 1] = t;
                    swapped = true;
                }
            }
            if (!swapped) break;
        }
        System.out.println(passes);
    }
}
