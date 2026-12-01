import java.io.*;
import java.util.*;

// Builds the whole number in a long and clamps only at the end. A 64-bit long holds about 19 digits,
// so a longer reading wraps around and the clamp sees a wrong (often negative) value.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < n; t++) {
            String line = br.readLine();
            int i = 0;
            while (i < line.length() && line.charAt(i) == ' ') i++;
            long sign = 1;
            if (i < line.length() && (line.charAt(i) == '+' || line.charAt(i) == '-')) {
                if (line.charAt(i) == '-') sign = -1;
                i++;
            }
            long value = 0;
            while (i < line.length() && Character.isDigit(line.charAt(i))) {
                value = value * 10 + (line.charAt(i) - '0');
                i++;
            }
            long ans = Math.max(-2147483648L, Math.min(2147483647L, sign * value));
            out.append(ans).append('\n');
        }
        System.out.print(out);
    }
}
