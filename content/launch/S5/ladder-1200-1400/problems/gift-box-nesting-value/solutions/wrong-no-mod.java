import java.io.*;
import java.util.*;

public class Main {
    // Wrong: keeps the exact values in a long and takes % only when printing. Doubling 63 or
    // more times overflows a long, so deep nests print garbage.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String s = br.readLine().trim();
        long[] st = new long[s.length() / 2 + 2];
        int top = 0;
        for (int i = 0; i < s.length(); i++) {
            if (s.charAt(i) == '(') {
                st[++top] = 0;
            } else {
                long inside = st[top--];
                long val = (s.charAt(i - 1) == '(') ? 1 : 2 * inside;
                st[top] += val;
            }
        }
        System.out.println(((st[0] % 1000000007L) + 1000000007L) % 1000000007L);
    }
}
