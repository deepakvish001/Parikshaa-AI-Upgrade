import java.io.*;
import java.util.*;

// WRONG: keeps low and high as static fields and never resets them between logs, so a deep
// dip in an earlier log leaks into every later one.
public class Main {
    static int low = 0, high = 0;

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int tc = 0; tc < t; tc++) {
            br.readLine();
            String s = br.readLine().trim();
            int cur = 0;
            for (int i = 0; i < s.length(); i++) {
                cur += s.charAt(i) == '+' ? 1 : -1;
                low = Math.min(low, cur);
                high = Math.max(high, cur);
            }
            out.append(-low).append(' ').append(-low + high).append('\n');
        }
        System.out.print(out);
    }
}
