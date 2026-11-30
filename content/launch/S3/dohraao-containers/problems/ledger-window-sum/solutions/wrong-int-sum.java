import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        int q = Integer.parseInt(st.nextToken()), k = Integer.parseInt(st.nextToken());
        // Bug: the running sum is an int. 3 entries of 10^9 already make 3 * 10^9, which wraps
        // around to -1294967296.
        ArrayDeque<Integer> book = new ArrayDeque<>();
        int sum = 0;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            st = new StringTokenizer(br.readLine());
            String op = st.nextToken();
            if (op.equals("pay")) {
                int x = Integer.parseInt(st.nextToken());
                book.addLast(x);
                sum += x;
                if (book.size() > k) sum -= book.pollFirst();
            } else if (op.equals("undo")) {
                if (!book.isEmpty()) sum -= book.pollLast();
            } else {
                out.append(sum).append('\n');
            }
        }
        System.out.print(out);
    }
}
