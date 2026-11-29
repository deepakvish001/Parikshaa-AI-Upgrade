import java.io.*;
import java.util.*;

public class Main {
    // Wrong: keeps n in an int. Numbers above 2147483647, such as 10^18, cannot even be read,
    // and Integer.parseInt throws an exception.
    static int digitSum(int n) {
        int total = 0;
        while (n > 0) {
            total += n % 10;
            n /= 10;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            int n = Integer.parseInt(br.readLine().trim());
            int steps = 0;
            while (n >= 10) {
                n = digitSum(n);
                steps++;
            }
            out.append(n).append(' ').append(steps).append('\n');
        }
        System.out.print(out);
    }
}
