import java.io.*;
import java.util.*;

public class Main {
    // Mistake: keeps the term and the total in int. 10^9 * 10^9 = 10^18 does not fit and wraps around.
    static int evaluate(String s) {
        int total = 0, term = 0;
        char op = '+';
        int i = 0, n = s.length();
        while (i < n) {
            char c = s.charAt(i);
            if (c == ' ') {
                i++;
            } else if (c >= '0' && c <= '9') {
                int x = 0;
                while (i < n && s.charAt(i) >= '0' && s.charAt(i) <= '9') {
                    x = x * 10 + (s.charAt(i) - '0');
                    i++;
                }
                if (op == '*') {
                    term = term * x;
                } else {
                    total += term;
                    term = (op == '+') ? x : -x;
                }
            } else {
                op = c;
                i++;
            }
        }
        return total + term;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) out.append(evaluate(br.readLine())).append('\n');
        System.out.print(out);
    }
}
