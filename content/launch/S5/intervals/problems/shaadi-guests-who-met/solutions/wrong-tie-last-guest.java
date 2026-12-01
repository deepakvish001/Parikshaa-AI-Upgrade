import java.io.*;
import java.util.*;

public class Main {
    // Wrong: updates the best guest on met >= best, so when two guests met the same
    // number of people it prints the LAST of them instead of the smallest number.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        int[] a = new int[n], b = new int[n];
        for (int k = 0; k < n; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            a[k] = Integer.parseInt(st.nextToken());
            b[k] = Integer.parseInt(st.nextToken());
        }
        int[] starts = a.clone(), ends = b.clone();
        Arrays.sort(starts);
        Arrays.sort(ends);
        long total = 0;
        int bestGuest = 0, best = -1;
        for (int i = 0; i < n; i++) {
            int lo = 0, hi = n;
            while (lo < hi) { int m = (lo + hi) >>> 1; if (ends[m] <= a[i]) lo = m + 1; else hi = m; }
            int gone = lo;
            lo = 0; hi = n;
            while (lo < hi) { int m = (lo + hi) >>> 1; if (starts[m] < b[i]) lo = m + 1; else hi = m; }
            int later = n - lo;
            int met = n - 1 - gone - later;
            total += met;
            if (met >= best) { best = met; bestGuest = i + 1; }
        }
        System.out.print(total / 2 + "\n" + bestGuest + " " + best + "\n");
    }
}
