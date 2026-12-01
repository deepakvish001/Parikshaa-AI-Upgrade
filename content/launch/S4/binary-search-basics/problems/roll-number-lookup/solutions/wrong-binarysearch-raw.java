import java.io.*;
import java.util.*;

public class Main {
    // Bug: Arrays.binarySearch returns -(insertion point) - 1 when the roll is absent. This program prints that
    // negative number as it is, instead of -1.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), q = Integer.parseInt(st.nextToken());
        int[] r = new int[n];
        st = new StringTokenizer(br.readLine());
        for (int i = 0; i < n; i++) r[i] = Integer.parseInt(st.nextToken());
        st = new StringTokenizer(br.readLine());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            int x = Integer.parseInt(st.nextToken());
            int idx = Arrays.binarySearch(r, x);
            out.append(idx >= 0 ? idx + 1 : idx).append('\n');
        }
        System.out.print(out);
    }
}
