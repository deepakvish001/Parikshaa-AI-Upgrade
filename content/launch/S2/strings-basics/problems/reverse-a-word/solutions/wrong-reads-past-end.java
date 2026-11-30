import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the loop runs while i <= n, so the last round asks for s.charAt(n), one box past the end.
    static String reverseWord(String s) {
        int n = s.length();
        String r = "";
        for (int i = 0; i <= n; i++) {
            r = s.charAt(i) + r;
        }
        return r;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            String s = br.readLine().trim();
            out.append(reverseWord(s)).append('\n');
        }
        System.out.print(out);
    }
}
