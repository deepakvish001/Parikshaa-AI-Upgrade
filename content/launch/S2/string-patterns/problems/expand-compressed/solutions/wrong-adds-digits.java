import java.io.*;
import java.util.*;

public class Main {
    // Wrong: adds the digits instead of placing them: num = num + digit.
    // "k12" gives 1 + 2 = 3 copies of k instead of 12.
    static String expandWord(String s) {
        StringBuilder r = new StringBuilder();
        int n = s.length();
        int i = 0;
        while (i < n) {
            char ch = s.charAt(i);
            int j = i + 1;
            int num = 0;
            while (j < n && Character.isDigit(s.charAt(j))) {
                num = num + (s.charAt(j) - '0');
                j++;
            }
            for (int k = 0; k < num; k++) r.append(ch);
            i = j;
        }
        return r.toString();
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) out.append(expandWord(br.readLine().trim())).append('\n');
        System.out.print(out);
    }
}
