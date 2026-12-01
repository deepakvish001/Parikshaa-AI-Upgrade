import java.io.*;
import java.util.*;

public class Main {
    // BUG: Java passes ints by value, so this swaps 2 local copies and the array never changes.
    static void swap(int x, int y) {
        int t = x;
        x = y;
        y = t;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] a = new int[n + 1];
        for (int i = 1; i <= n; i++) a[i] = Integer.parseInt(st.nextToken());
        StringBuilder out = new StringBuilder();
        int swaps = 0;
        for (int i = 1; i < n; i++) {
            int j = i;
            for (int k = i + 1; k <= n; k++)
                if (a[k] < a[j]) j = k;
            if (j == i) continue;
            swap(a[i], a[j]);
            swaps++;
            out.append(i).append(' ').append(j).append('\n');
        }
        out.append(swaps).append('\n');
        System.out.print(out);
    }
}
