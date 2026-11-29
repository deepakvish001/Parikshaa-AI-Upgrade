import java.io.*;
import java.util.*;

public class Main {
    // Wrong: tries every box size from 1 to n. Correct, but for n near 10^10
    // that is 10^10 steps for one number, far over the time limit.
    static int countDivisors(long n) {
        int count = 0;
        for (long size = 1; size <= n; size++) {
            if (n % size == 0) count++;
        }
        return count;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            long n = Long.parseLong(br.readLine().trim());
            out.append(countDivisors(n)).append('\n');
        }
        System.out.print(out);
    }
}
