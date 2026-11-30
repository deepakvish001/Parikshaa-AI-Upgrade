import java.io.*;
import java.util.*;

public class Main {
    // Wrong: calls gcdOf(a % b, b) instead of gcdOf(b, a % b). The second number
    // never changes, so when b != 0 the call repeats for ever and the stack overflows.
    static long gcdOf(long a, long b) {
        if (b == 0) return a;
        return gcdOf(a % b, b);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            long a = Long.parseLong(st.nextToken()), b = Long.parseLong(st.nextToken());
            out.append(gcdOf(a, b)).append('\n');
        }
        System.out.print(out);
    }
}
