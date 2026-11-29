import java.io.*;
import java.util.*;

public class Main {
    // Wrong: counts the places on the whole string, minus sign included, so the '-' is
    // treated like a digit and -100 becomes -,100.
    static String withCommas(long x) {
        String s = String.valueOf(x);
        int size = s.length();
        StringBuilder r = new StringBuilder();
        for (int i = 0; i < size; i++) {
            if (i > 0 && (size - i) % 3 == 0) r.append(',');
            r.append(s.charAt(i));
        }
        return r.toString();
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) out.append(withCommas(Long.parseLong(br.readLine().trim()))).append('\n');
        System.out.print(out);
    }
}
