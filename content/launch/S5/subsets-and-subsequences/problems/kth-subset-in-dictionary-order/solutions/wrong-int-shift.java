import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the block size is 1 << (n - j), an int shift. For n - j = 31 it is negative, and
    // from 32 on Java shifts by (n - j) % 32, so 1 << 32 is 1. Big blocks get wrong sizes.
    static void kthList(int lo, int n, long k, List<Integer> out) {
        for (int j = lo; j <= n; j++) {
            int block = 1 << (n - j);
            if (k <= block) {
                out.add(j);
                if (k > 1) kthList(j + 1, n, k - 1, out);
                return;
            }
            k -= block;
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder sb = new StringBuilder();
        for (int q = 0; q < t; q++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int n = Integer.parseInt(st.nextToken());
            long k = Long.parseLong(st.nextToken());
            List<Integer> out = new ArrayList<>();
            kthList(1, n, k, out);
            for (int p = 0; p < out.size(); p++) {
                if (p > 0) sb.append(' ');
                sb.append(out.get(p));
            }
            sb.append('\n');
        }
        System.out.print(sb);
    }
}
