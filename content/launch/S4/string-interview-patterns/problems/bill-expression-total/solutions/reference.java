import java.io.*;
import java.util.*;

public class Main {
    // One pass with a running term: total holds the closed terms, term is the term being built,
    // with its sign. * multiplies the term; + or - closes it and starts a new one.
    static long evaluate(String s) {
        long total = 0, term = 0;
        char op = '+';   // the operator just before the number being read
        int i = 0, n = s.length();
        while (i < n) {
            char c = s.charAt(i);
            if (c == ' ') {
                i++;
            } else if (c >= '0' && c <= '9') {
                long x = 0;
                while (i < n && s.charAt(i) >= '0' && s.charAt(i) <= '9') {
                    x = x * 10 + (s.charAt(i) - '0');
                    i++;
                }
                if (op == '*') {
                    term = term * x;  // viz: times
                } else {
                    total += term;
                    term = (op == '+') ? x : -x;  // viz: new-term
                }
            } else {
                op = c;
                i++;
            }
        }
        return total + term;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = Integer.parseInt(in.nextLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            out.append(evaluate(in.nextLine())).append('\n');   // the whole line: it can contain spaces
        }
        System.out.print(out);
    }
}

// Reads input fast. Here you only call in.nextLine(), which returns one whole line.
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));

    String nextLine() throws IOException {
        String line = br.readLine();
        return line == null ? "" : line;
    }
}
