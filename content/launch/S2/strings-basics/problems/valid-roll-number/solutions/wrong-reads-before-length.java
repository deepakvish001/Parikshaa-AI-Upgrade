import java.io.*;
import java.util.*;

public class Main {
    static boolean d(char c) { return c >= '0' && c <= '9'; }

    static boolean u(char c) { return c >= 'A' && c <= 'Z'; }

    // Wrong: checks the characters first and the length last. For a short string that starts
    // with digits, like "2" or "23CS", charAt runs past the end before the length check is
    // reached, and Java throws StringIndexOutOfBoundsException.
    static boolean isValidRoll(String s) {
        return d(s.charAt(0)) && d(s.charAt(1)) && u(s.charAt(2)) && u(s.charAt(3))
            && d(s.charAt(4)) && d(s.charAt(5)) && d(s.charAt(6)) && s.length() == 7;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            out.append(isValidRoll(br.readLine().trim()) ? "VALID" : "INVALID").append('\n');
        }
        System.out.print(out);
    }
}
