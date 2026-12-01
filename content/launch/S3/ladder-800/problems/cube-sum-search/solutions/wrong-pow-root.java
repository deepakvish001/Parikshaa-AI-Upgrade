import java.io.*;
import java.util.*;

// Finds b with (long) Math.pow(rest, 1.0 / 3). The double result for a perfect cube
// is often a tiny bit below the true root (pow(1728, 1/3) is 11.999...), and the cast
// cuts it down to 11, so real pairs are missed.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken();
        int t = (int) st.nval;
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            st.nextToken();
            long x = (long) st.nval;
            int count = 0;
            for (long a = 1; 2 * a * a * a <= x; a++) {
                long rest = x - a * a * a;
                long b = (long) Math.pow(rest, 1.0 / 3);
                if (b * b * b == rest) count++;
            }
            out.append(count).append('\n');
        }
        System.out.print(out);
    }
}
