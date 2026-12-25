import java.io.*;
import java.util.*;

public class Main {
    // Return the total of every element; a TreeMap keeps the names in alphabetical order.
    static TreeMap<String, Long> atomCounts(String formula) {
        TreeMap<String, Long> total = new TreeMap<>();
        long[] outer = new long[formula.length() + 1];
        int top = 0;
        outer[0] = 1;
        long pending = 1;
        int i = formula.length() - 1;
        while (i >= 0) {
            int j = i;
            char c = formula.charAt(i);
            if (Character.isDigit(c)) {
                while (j > 0 && Character.isDigit(formula.charAt(j - 1))) j--;
                pending = Long.parseLong(formula.substring(j, i + 1));
            } else if (c == ')') {
                outer[top + 1] = outer[top] * pending;
                top++;  // viz: open
                pending = 1;
            } else if (c == '(') {
                top--;  // viz: close
                pending = 1;
            } else {
                while (Character.isLowerCase(formula.charAt(j))) j--;
                String name = formula.substring(j, i + 1);
                total.merge(name, outer[top] * pending, Long::sum);  // viz: atom
                pending = 1;
            }
            i = j - 1;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String formula = in.next();
        StringBuilder out = new StringBuilder();
        for (Map.Entry<String, Long> entry : atomCounts(formula).entrySet())
            out.append(entry.getKey()).append(' ').append(entry.getValue()).append('\n');
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
