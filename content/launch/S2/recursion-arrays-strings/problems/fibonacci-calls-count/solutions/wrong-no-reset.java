import java.io.*;
import java.util.*;

public class Main {
    static long calls = 0;

    static long fib(int n) {
        calls++;
        if (n <= 1) return n;
        return fib(n - 1) + fib(n - 2);
    }

    // Wrong: never sets calls back to 0, so from the second question on
    // the count also includes all the calls of the earlier questions.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            int n = Integer.parseInt(br.readLine().trim());
            long value = fib(n);
            out.append(value).append(' ').append(calls).append('\n');
        }
        System.out.print(out);
    }
}
