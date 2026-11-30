import java.io.*;
import java.util.*;

public class Main {
    // Bug: divides (l + r) by 2 before multiplying. When l + r is odd the half is cut
    // (toward zero in Java: 7 / 2 = 3 and -5 / 2 = -2), so the answer is wrong.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int q = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            long l = Long.parseLong(st.nextToken());
            long r = Long.parseLong(st.nextToken());
            long total = (l + r) / 2 * (r - l + 1);
            out.append(total).append('\n');
        }
        System.out.print(out);
    }
}
