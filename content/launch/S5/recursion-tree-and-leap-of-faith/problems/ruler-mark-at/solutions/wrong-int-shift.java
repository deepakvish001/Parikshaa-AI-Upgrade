import java.io.*;
import java.util.*;

public class Main {
    // Wrong: middle is a long, but 1 << (k - 1) is computed in int first. Java keeps only the
    // last 5 bits of the shift, so for k = 32 it is -2147483648 and for k = 33 it is 1 again.
    // Every ruler with k > 31 gets a wrong middle.
    static int markAt(int k, long p) {
        if (k == 1) return 1;
        long middle = 1 << (k - 1);
        if (p == middle) return k;
        if (p < middle) return markAt(k - 1, p);
        return markAt(k - 1, p - middle);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int k = Integer.parseInt(st.nextToken());
            long p = Long.parseLong(st.nextToken());
            out.append(markAt(k, p)).append('\n');
        }
        System.out.print(out);
    }
}
