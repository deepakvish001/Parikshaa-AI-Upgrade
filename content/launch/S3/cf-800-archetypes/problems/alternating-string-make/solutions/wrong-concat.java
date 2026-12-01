import java.io.*;
import java.util.*;

public class Main {
    // Bug: right YES/NO and the right pattern, but the string grows with s = s + c. Every
    // + copies the whole string, so a test of length L costs about L * L / 2 character
    // copies: 2 * 10^10 for x = y = 10^5.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int x = Integer.parseInt(st.nextToken()), y = Integer.parseInt(st.nextToken());
            if (Math.abs(x - y) > 1) {
                out.append("NO\n");
                continue;
            }
            char first = x >= y ? 'a' : 'b', second = x >= y ? 'b' : 'a';
            String s = "";
            for (int i = 0; i < x + y; i++) s = s + (i % 2 == 0 ? first : second);
            out.append("YES\n").append(s).append('\n');
        }
        System.out.print(out);
    }
}
