import java.io.*;
import java.util.*;

// Mistake: "buy on the cheapest day". It takes the first day with the lowest price as i and the
// last day as j (every later price is at least the lowest). When the lowest price comes late,
// an earlier, slightly dearer day gives a much longer gap.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        long[] a = new long[n];
        for (int k = 0; k < n; k++) a[k] = Long.parseLong(st.nextToken());
        int cheapest = 0;
        for (int k = 1; k < n; k++) if (a[k] < a[cheapest]) cheapest = k;
        System.out.println(n - 1 - cheapest);
    }
}
