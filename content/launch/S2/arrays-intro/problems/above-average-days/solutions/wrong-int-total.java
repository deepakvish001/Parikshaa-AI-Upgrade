import java.io.*;
import java.util.*;

public class Main {
    // Wrong: keeps the total and the product a[i] * n in int. With values up to 10^9
    // the total passes 2^31 - 1 and wraps around to a wrong (often negative) number.
    static int countAtOrAbove(int[] a) {
        int n = a.length;
        int total = 0;
        for (int i = 0; i < n; i++) total += a[i];
        int count = 0;
        for (int i = 0; i < n; i++) {
            if (a[i] * n >= total) count++;
        }
        return count;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(st.nextToken());
        System.out.println(countAtOrAbove(a));
    }
}
