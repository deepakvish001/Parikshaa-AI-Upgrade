import java.io.*;
import java.util.*;

public class Main {
    // Wrong: reads each number with Integer.parseInt into an int. A value above 2147483647,
    // such as 98765432109876, throws NumberFormatException and the program crashes.
    static String digitInfo(int n) {
        String s = String.valueOf(n);
        int total = 0;
        for (int i = 0; i < s.length(); i++) total += s.charAt(i) - '0';
        return s.length() + " " + total;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) out.append(digitInfo(Integer.parseInt(br.readLine().trim()))).append('\n');
        System.out.print(out);
    }
}
