import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the recursion is right, but the product is an int. 9^10 is already
    // above 2^31 - 1, so numbers with many big digits wrap around.
    static int digitProduct(long n) {
        if (n < 10) return (int) n;
        return (int) (n % 10) * digitProduct(n / 10);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            long n = Long.parseLong(br.readLine().trim());
            out.append(digitProduct(n)).append('\n');
        }
        System.out.print(out);
    }
}
