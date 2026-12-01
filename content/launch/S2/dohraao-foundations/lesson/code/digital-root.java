import java.io.*;
import java.util.*;

public class Main {
    static int digitSum(long n) {
        if (n < 10) return (int) n;
        return (int) (n % 10) + digitSum(n / 10);
    }

    // Keep adding the digits until one digit is left.
    static int digitalRoot(long n) {
        if (n < 10) return (int) n;
        return digitalRoot(digitSum(n));
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        while (st.hasMoreTokens()) {
            long n = Long.parseLong(st.nextToken());
            System.out.println(n + " -> " + digitalRoot(n));
        }
    }
}
