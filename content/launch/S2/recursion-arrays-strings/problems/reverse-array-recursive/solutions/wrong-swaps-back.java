import java.io.*;
import java.util.*;

public class Main {
    // Wrong: keeps going while i < n instead of stopping when i meets j. After the middle,
    // each pair is swapped a second time, so every swap is undone and the array comes out unchanged.
    static void reverseFrom(long[] a, int i) {
        if (i >= a.length) return;
        int j = a.length - 1 - i;
        long tmp = a[i];
        a[i] = a[j];
        a[j] = tmp;
        reverseFrom(a, i + 1);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        long[] a = new long[n];
        for (int k = 0; k < n; k++) a[k] = Long.parseLong(st.nextToken());
        reverseFrom(a, 0);
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < n; k++) out.append(k > 0 ? " " : "").append(a[k]);
        System.out.println(out);
    }
}
