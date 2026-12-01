import java.io.*;
import java.util.*;

public class Main {
    // Wrong: uses int everywhere. int stops at 2147483647, so x * x wraps around for any
    // side above 46340, and the sum can wrap even when each square fits.
    static int square(int x) {
        return x * x;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int a = Integer.parseInt(st.nextToken()), b = Integer.parseInt(st.nextToken());
            int total = square(a) + square(b);
            out.append(total).append('\n');
        }
        System.out.print(out);
    }
}
