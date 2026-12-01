import java.io.*;
import java.util.*;

public class Main {
    static int digitSum(String s, int i) {
        if (i == s.length()) return 0;
        return (s.charAt(i) - '0') + digitSum(s, i + 1);
    }

    // Wrong: starts the recursion at index 1, as if strings were counted from 1,
    // so the first digit is never added.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            String s = br.readLine().trim();
            out.append(digitSum(s, 1)).append('\n');
        }
        System.out.print(out);
    }
}
