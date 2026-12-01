import java.io.*;
import java.util.*;

// The right formula, but in int. x + 2 * y can reach 3 * 10^9, which wraps around
// to a negative number in a 32-bit int.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int x = Integer.parseInt(st.nextToken());
            int y = Integer.parseInt(st.nextToken());
            int c = Integer.parseInt(st.nextToken());
            int half = c / 2;
            int bySpace = (x + 2 * y + c - 1) / c;
            int byBig = (y + half - 1) / half;
            out.append(Math.max(bySpace, byBig)).append('\n');
        }
        System.out.print(out);
    }
}
