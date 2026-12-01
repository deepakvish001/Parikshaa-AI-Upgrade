import java.io.*;
import java.util.*;

public class Main {
    static int deepest = 0;

    // Wrong: n is read as an int. Any n above 2147483647 (10^18 is far above)
    // makes Integer.parseInt throw NumberFormatException, and the program crashes.
    static int steps(int n, int level) {
        if (n == 1) {
            deepest = level;
            return 0;
        }
        if (n % 2 == 0) return 1 + steps(n / 2, level + 1);
        return 1 + steps(n - 1, level + 1);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            int n = Integer.parseInt(br.readLine().trim());
            deepest = 0;
            int f = steps(n, 1);
            out.append(f).append(' ').append(deepest).append('\n');
        }
        System.out.print(out);
    }
}
