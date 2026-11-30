import java.io.*;
import java.util.*;

public class Main {
    // Bug: total is an int. 3 readings of 10^9 make 3 * 10^9, past 2147483647, so the sum
    // wraps around to a negative number.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        int k = Integer.parseInt(st.nextToken());
        st = new StringTokenizer(br.readLine());
        ArrayDeque<Integer> window = new ArrayDeque<>();
        int total = 0;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            int x = Integer.parseInt(st.nextToken());
            window.addLast(x);
            total += x;
            if (window.size() > k) total -= window.pollFirst();
            out.append(total).append('\n');
        }
        System.out.print(out);
    }
}
