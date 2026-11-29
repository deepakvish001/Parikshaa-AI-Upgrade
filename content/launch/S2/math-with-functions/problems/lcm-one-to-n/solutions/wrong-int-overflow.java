import java.io.*;
import java.util.*;

public class Main {
    static int gcdOf(int a, int b) {
        while (b != 0) {
            int r = a % b;
            a = b;
            b = r;
        }
        return a;
    }

    // Wrong: keeps the answer in an int. lcm(1..23) = 5354228880 is bigger than
    // 2^31 - 1, so from n = 23 on the value wraps around and is garbage.
    static int lcmOf(int a, int b) {
        return a / gcdOf(a, b) * b;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            int n = Integer.parseInt(br.readLine().trim());
            int ans = 1;
            for (int i = 2; i <= n; i++) ans = lcmOf(ans, i);
            out.append(ans).append('\n');
        }
        System.out.print(out);
    }
}
