import java.io.*;
import java.util.*;

public class Main {
    // Wrong: always returns the one character at index n / 2, so an even word gets only
    // the second of its two middle characters.
    static String middlePart(String s) {
        int n = s.length();
        return String.valueOf(s.charAt(n / 2));
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            out.append(middlePart(br.readLine().trim())).append('\n');
        }
        System.out.print(out);
    }
}
