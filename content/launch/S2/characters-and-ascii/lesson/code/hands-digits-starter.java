import java.io.*;

public class Main {
    // The sum of the digits of a number written as text.
    static long digitSum(String s) {
        long sum = 0;
        // TODO: for each character c, add c - '0'
        return sum;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String s = br.readLine().trim();     // up to 10^5 digits
        System.out.println(digitSum(s));
    }
}
