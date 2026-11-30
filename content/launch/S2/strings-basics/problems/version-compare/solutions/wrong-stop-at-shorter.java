import java.io.*;
import java.util.*;

public class Main {
    // Wrong: compares part by part as numbers, but stops as soon as the SHORTER version runs out
    // and calls them the same, so 3.4.5 and 3.4.5.1 are reported as SAME.
    static int compareVersions(String a, String b) {
        String[] pa = a.split("\\."), pb = b.split("\\.");
        int k = Math.min(pa.length, pb.length);
        for (int p = 0; p < k; p++) {
            long x = Long.parseLong(pa[p]), y = Long.parseLong(pb[p]);
            if (x != y) return x > y ? 1 : -1;
        }
        return 0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int c = compareVersions(st.nextToken(), st.nextToken());
            out.append(c > 0 ? "FIRST" : c < 0 ? "SECOND" : "SAME").append('\n');
        }
        System.out.print(out);
    }
}
