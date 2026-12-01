import java.io.*;
import java.util.*;

public class Main {
    // Wrong: n is an int. For some starting numbers (113383 is the first) the value
    // 3n + 1 passes 2147483647 and wraps around to a negative number. From there the
    // rule never reaches 1, the calls never stop, and Java throws StackOverflowError.
    static int stepsToOne(int n) {
        if (n == 1) return 0;
        if (n % 2 == 0) return 1 + stepsToOne(n / 2);
        return 1 + stepsToOne(3 * n + 1);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            int n = Integer.parseInt(br.readLine().trim());
            out.append(stepsToOne(n)).append('\n');
        }
        System.out.print(out);
    }
}
