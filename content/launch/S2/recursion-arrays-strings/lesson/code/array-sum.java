import java.io.*;
import java.util.*;

public class Main {
    // Sum of a[i..n-1]. Only the reference to the array is copied per call.
    static long sumFrom(long[] a, int i) {
        if (i == a.length) return 0;              // nothing left
        return a[i] + sumFrom(a, i + 1);
    }

    // Largest of a[i..n-1], for i < n.
    static long maxFrom(long[] a, int i) {
        if (i == a.length - 1) return a[i];       // one value left
        long rest = maxFrom(a, i + 1);
        return a[i] > rest ? a[i] : rest;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = Long.parseLong(st.nextToken());
        System.out.println("sum " + sumFrom(a, 0));
        System.out.println("max " + maxFrom(a, 0));
    }
}
