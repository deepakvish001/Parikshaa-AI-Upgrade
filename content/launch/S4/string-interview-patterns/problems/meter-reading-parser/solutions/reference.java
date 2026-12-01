import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        final long LOW = -2147483648L, HIGH = 2147483647L;
        int n = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < n; t++) {
            String line = br.readLine();   // whole line: the spaces matter
            int i = 0;
            while (i < line.length() && line.charAt(i) == ' ') i++;   // skip the leading spaces
            long sign = 1;
            if (i < line.length() && (line.charAt(i) == '+' || line.charAt(i) == '-')) {
                if (line.charAt(i) == '-') sign = -1;
                i++;
            }
            long value = 0;
            while (i < line.length() && line.charAt(i) >= '0' && line.charAt(i) <= '9') {
                value = value * 10 + (line.charAt(i) - '0');   // viz: digit
                if (value > 2147483648L) break;   // already past every 32-bit value: the reading is clamped
                i++;
            }
            long ans = Math.max(LOW, Math.min(HIGH, sign * value));
            out.append(ans).append('\n');   // viz: done
        }
        System.out.print(out);
    }
}
