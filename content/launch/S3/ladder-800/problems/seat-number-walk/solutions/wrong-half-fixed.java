import java.io.*;
import java.util.*;

// Fixes the place with (s - 1) % w + 1, but computes the row as s / w + 1. For a seat at
// the right end of a row (s a multiple of w) the row comes out 1 too big.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            long w = Long.parseLong(st.nextToken());
            long a = Long.parseLong(st.nextToken());
            long b = Long.parseLong(st.nextToken());
            long ra = a / w + 1, ca = (a - 1) % w + 1;
            long rb = b / w + 1, cb = (b - 1) % w + 1;
            out.append(Math.abs(ra - rb) + Math.abs(ca - cb)).append('\n');
        }
        System.out.print(out);
    }
}
