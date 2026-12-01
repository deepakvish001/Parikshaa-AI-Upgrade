import java.io.*;
import java.util.*;

// Reads the number as text and sums the digits correctly, but only ever adds coins:
// it prints (k - r) % k. When r is more than k / 2, going down is shorter.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String num = st.nextToken();
            int k = Integer.parseInt(st.nextToken());
            long s = 0;
            for (int i = 0; i < num.length(); i++) s += num.charAt(i) - '0';
            int r = (int) (s % k);
            out.append((k - r) % k).append('\n');
        }
        System.out.print(out);
    }
}
