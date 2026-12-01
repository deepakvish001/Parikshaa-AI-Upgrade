import java.io.*;
import java.util.*;

public class Main {
    // Bug: shifts while a[j] >= key, so the new stamp also slides past stamps with the same number. Those extra
    // shifts are counted, and the sort is no longer stable.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(st.nextToken());
        int shifts = 0;
        for (int i = 1; i < n; i++) {
            int key = a[i];
            int j = i - 1;
            while (j >= 0 && a[j] >= key) {
                a[j + 1] = a[j];
                shifts++;
                j--;
            }
            a[j + 1] = key;
        }
        System.out.println(shifts);
    }
}
