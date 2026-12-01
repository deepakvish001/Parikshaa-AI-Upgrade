import java.io.*;
import java.util.*;

public class Main {
    static long[] a, tmp;   // tmp is made once in main; reuse it in every merge

    // Sort a[lo..hi] and return the number of pairs i < j in it with a[i] > 2 * a[j].
    static long sortCount(int lo, int hi) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        a = new long[n];
        for (int k = 0; k < n; k++) a[k] = Long.parseLong(st.nextToken());
        tmp = new long[n];
        System.out.println(sortCount(0, n - 1));
    }
}
