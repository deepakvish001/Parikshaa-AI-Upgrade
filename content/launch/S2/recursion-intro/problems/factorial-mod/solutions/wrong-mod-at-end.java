import java.io.*;
import java.util.*;

public class Main {
    // Wrong: builds the exact n! in a long and takes % only once at the end.
    // From 21! on, the product no longer fits in 64 bits and wraps around.
    static long fact(long n) {
        if (n <= 1) return 1;
        return n * fact(n - 1);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            long n = Long.parseLong(br.readLine().trim());
            out.append(fact(n) % 1000000007L).append('\n');
        }
        System.out.print(out);
    }
}
