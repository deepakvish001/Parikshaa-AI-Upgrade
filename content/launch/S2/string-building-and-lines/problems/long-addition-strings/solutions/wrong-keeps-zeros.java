import java.io.*;
import java.util.*;

public class Main {
    // Wrong: adds correctly but never removes the leading zeros, so 0099 + 1 gives 0100
    // and 000 + 0 gives 000.
    static String addStrings(String a, String b) {
        int i = a.length() - 1, j = b.length() - 1, carry = 0;
        StringBuilder r = new StringBuilder();
        while (i >= 0 || j >= 0 || carry > 0) {
            int d = carry;
            if (i >= 0) d += a.charAt(i--) - '0';
            if (j >= 0) d += b.charAt(j--) - '0';
            r.append((char) ('0' + d % 10));
            carry = d / 10;
        }
        return r.reverse().toString();
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            out.append(addStrings(st.nextToken(), st.nextToken())).append('\n');
        }
        System.out.print(out);
    }
}
