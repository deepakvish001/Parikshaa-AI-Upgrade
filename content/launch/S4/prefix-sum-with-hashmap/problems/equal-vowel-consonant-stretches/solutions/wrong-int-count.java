import java.io.*;
import java.util.*;

// Mistake: keeps the answer in an int. With 2 * 10^5 letters the answer can reach about
// 10^10, more than 2^31 - 1, so the int wraps around and prints a wrong (even negative) number.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String s = in.next();
        HashMap<Integer, Integer> count = new HashMap<>();
        count.put(0, 1);
        int bal = 0;
        int total = 0;
        for (int i = 0; i < n; i++) {
            char ch = s.charAt(i);
            bal += (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') ? 1 : -1;
            int c = count.getOrDefault(bal, 0);
            total += c;
            count.put(bal, c + 1);
        }
        System.out.println(total);
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
