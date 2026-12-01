import java.io.*;
import java.math.BigInteger;

// Cuts out the sign and all the digits, builds the exact number with BigInteger, then clamps.
// Correct, but turning d digits into a BigInteger takes about d^2 steps: far too slow for a reading
// of 8 * 10^5 digits.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        BigInteger hi = BigInteger.valueOf(2147483647L), lo = BigInteger.valueOf(-2147483648L);
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < n; t++) {
            String line = br.readLine();
            int i = 0;
            while (i < line.length() && line.charAt(i) == ' ') i++;
            int start = i;
            if (i < line.length() && (line.charAt(i) == '+' || line.charAt(i) == '-')) i++;
            int firstDigit = i;
            while (i < line.length() && Character.isDigit(line.charAt(i))) i++;
            if (i == firstDigit) {
                out.append(0).append('\n');
                continue;
            }
            BigInteger v = new BigInteger(line.substring(start, i));
            if (v.compareTo(hi) > 0) v = hi;
            if (v.compareTo(lo) < 0) v = lo;
            out.append(v).append('\n');
        }
        System.out.print(out);
    }
}
