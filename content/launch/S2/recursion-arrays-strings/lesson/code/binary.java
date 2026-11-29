import java.io.*;
import java.util.*;

public class Main {
    // Append n in base 2: first the bits of n / 2, then the last bit n % 2.
    static void binary(long n, StringBuilder out) {
        if (n >= 2) binary(n / 2, out);
        out.append(n % 2);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        while (st.hasMoreTokens()) {
            long n = Long.parseLong(st.nextToken());
            StringBuilder out = new StringBuilder();
            binary(n, out);
            System.out.println(n + " = " + out);
        }
    }
}
