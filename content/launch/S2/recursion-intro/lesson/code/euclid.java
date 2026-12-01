import java.io.*;
import java.util.*;

public class Main {
    // Euclid: gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a.
    static long gcdOf(long a, long b) {
        if (b == 0) return a;
        return gcdOf(b, a % b);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line;
        while ((line = br.readLine()) != null) {
            StringTokenizer st = new StringTokenizer(line);
            if (!st.hasMoreTokens()) continue;
            long a = Long.parseLong(st.nextToken()), b = Long.parseLong(st.nextToken());
            System.out.println("gcd(" + a + ", " + b + ") = " + gcdOf(a, b));
        }
    }
}
