import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the recursive step is n - 1 and every n is added, so the odd numbers
    // are added too and the answer is 1 + 2 + ... + n.
    static long evenSum(int n) {
        if (n == 0) return 0;
        return n + evenSum(n - 1);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            int n = Integer.parseInt(br.readLine().trim());
            out.append(evenSum(n)).append('\n');
        }
        System.out.print(out);
    }
}
