import java.io.*;
import java.util.*;

public class Main {
    // Bug: prints the 0-based index i instead of the position i + 1. Every found answer is 1 too small
    // (a name whose 1st letter is unique prints 0), and only the -1 lines are right.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int q = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < q; t++) {
            String s = br.readLine().trim();
            HashMap<Character, Integer> cnt = new HashMap<>();
            for (int i = 0; i < s.length(); i++) cnt.merge(s.charAt(i), 1, Integer::sum);
            int ans = -1;
            for (int i = 0; i < s.length(); i++) {
                if (cnt.get(s.charAt(i)) == 1) {
                    ans = i;
                    break;
                }
            }
            out.append(ans).append('\n');
        }
        System.out.print(out);
    }
}
