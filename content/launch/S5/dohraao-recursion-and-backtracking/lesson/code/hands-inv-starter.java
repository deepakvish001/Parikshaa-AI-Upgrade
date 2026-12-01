import java.util.*;
import java.io.*;

public class Main {
    static int[] a, tmp;

    // Sort a[lo..hi] and return the number of pairs i < j in it with a[i] > a[j].
    static long sortCount(int lo, int hi) {
        // TODO: your code here (split, count both halves, count while merging)
        return 0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder all = new StringBuilder();
        String line;
        while ((line = br.readLine()) != null) all.append(line).append(' ');
        StringTokenizer st = new StringTokenizer(all.toString());
        int n = Integer.parseInt(st.nextToken());
        a = new int[n];
        tmp = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(st.nextToken());
        System.out.println(sortCount(0, n - 1));
    }
}
