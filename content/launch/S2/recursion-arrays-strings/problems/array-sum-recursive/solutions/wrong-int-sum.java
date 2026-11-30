import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the total is kept in an int. Three values of 10^9 already pass 2^31 - 1,
    // and Java int arithmetic silently wraps around.
    static int sumFrom(int[] a, int i) {
        if (i == a.length) return 0;
        return a[i] + sumFrom(a, i + 1);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] a = new int[n];
        for (int k = 0; k < n; k++) a[k] = Integer.parseInt(st.nextToken());
        System.out.println(sumFrom(a, 0));
    }
}
