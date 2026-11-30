import java.io.*;
import java.util.*;

public class Main {
    // Wrong: starts result at n and multiplies down to 2. Right for n >= 1,
    // but for n = 0 it returns 0, while 0 friends can sit in exactly 1 way.
    static long factorial(int n) {
        long result = n;
        for (int i = n - 1; i >= 2; i--) result *= i;
        return result;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            int n = Integer.parseInt(br.readLine().trim());
            out.append(factorial(n)).append('\n');
        }
        System.out.print(out);
    }
}
