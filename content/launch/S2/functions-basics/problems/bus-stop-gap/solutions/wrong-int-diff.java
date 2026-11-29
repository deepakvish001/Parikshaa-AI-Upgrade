import java.io.*;
import java.util.*;

public class Main {
    // Wrong: uses int. The markers fit in int, but their difference can be 4 * 10^9,
    // which is more than 2147483647, so it wraps around to a negative number.
    static int absDiff(int x, int y) {
        if (x > y) return x - y;
        return y - x;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int x = Integer.parseInt(st.nextToken()), y = Integer.parseInt(st.nextToken());
            out.append(absDiff(x, y)).append('\n');
        }
        System.out.print(out);
    }
}
