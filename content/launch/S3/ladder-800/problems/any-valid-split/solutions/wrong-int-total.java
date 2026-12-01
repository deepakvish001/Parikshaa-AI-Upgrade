import java.io.*;
import java.util.*;

// The right method, but the total n * (n + 1) / 2 is computed in int. For n = 10^5,
// n * (n + 1) is about 10^10 and wraps around, so the total and the target are wrong.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int n = Integer.parseInt(st.nextToken());
            long d = Long.parseLong(st.nextToken());
            int total = n * (n + 1) / 2;
            if (d > total || (total + d) % 2 != 0) {
                out.append("-1\n");
                continue;
            }
            long rest = (total + d) / 2;
            StringBuilder line = new StringBuilder();
            int k = 0;
            for (int w = n; w >= 1; w--) {
                if (w <= rest) {
                    if (k > 0) line.append(' ');
                    line.append(w);
                    k++;
                    rest -= w;
                }
            }
            out.append(k).append('\n').append(line).append('\n');
        }
        System.out.print(out);
    }
}
