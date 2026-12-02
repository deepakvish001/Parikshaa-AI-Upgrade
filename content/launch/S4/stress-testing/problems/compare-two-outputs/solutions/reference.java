import java.io.*;
import java.util.*;

public class Main {
    // Only spaces at the END of a line are ignored. Leading and inner spaces count.
    static String clean(String s) {
        int end = s.length();
        while (end > 0 && s.charAt(end - 1) == ' ') end--;
        return s.substring(0, end);
    }

    static String show(String s) { return s == null ? "missing" : "[" + s + "]"; }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int tests = Integer.parseInt(br.readLine().trim());
        for (int t = 1; t <= tests; t++) {
            int a = Integer.parseInt(br.readLine().trim());
            String[] brute = new String[a];
            for (int i = 0; i < a; i++) brute[i] = br.readLine();
            int b = Integer.parseInt(br.readLine().trim());
            String[] fast = new String[b];
            for (int i = 0; i < b; i++) fast[i] = br.readLine();
            int rows = Math.max(a, b);  // viz: test
            for (int j = 0; j < rows; j++) {
                String x = j < a ? clean(brute[j]) : null;  // null: this output has no line j + 1
                String y = j < b ? clean(fast[j]) : null;
                if (!Objects.equals(x, y)) {  // viz: line
                    System.out.print("DIFF test " + t + " line " + (j + 1) + "\nbrute: " + show(x) + "\nfast: " + show(y) + "\n");
                    return;
                }
            }
        }
        System.out.println("ALL MATCH");
    }
}
