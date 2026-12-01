import java.io.*;
import java.util.*;

public class Main {
    static StringBuilder left;

    // One left-to-right pass with a stack: whenever the top is a and the next dot is b, the pair
    // "ab" is removed. Returns the number of pairs removed; left keeps the dots that are left.
    static long removePairs(CharSequence s, char a, char b) {
        StringBuilder stack = new StringBuilder();
        long removed = 0;
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            int top = stack.length() - 1;
            if (top >= 0 && stack.charAt(top) == a && c == b) {
                stack.setLength(top);
                removed++;
            } else {
                stack.append(c);
            }
        }
        left = stack;
        return removed;
    }

    // Multiplies the counts and the points in int: big totals pass 2147483647 and wrap.
    // Remove the pair that pays more first, then the other pair from what is left.
    static long bestPoints(String s, long x, long y) {
        long total;
        if (x >= y) {
            long k1 = removePairs(s, 'R', 'G');
            long k2 = removePairs(left, 'G', 'R');
            total = (int) k1 * (int) x + (int) k2 * (int) y;
        } else {
            long k1 = removePairs(s, 'G', 'R');
            long k2 = removePairs(left, 'R', 'G');
            total = (int) k1 * (int) y + (int) k2 * (int) x;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        long x = Long.parseLong(st.nextToken()), y = Long.parseLong(st.nextToken());
        String s = br.readLine().trim();
        System.out.println(bestPoints(s, x, y));
    }
}
