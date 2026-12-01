import java.io.*;
import java.util.*;

public class Main {
    // Wrong: strikes the k biggest digits (9s first, then 8s, ...), the leftmost of each first.
    // Small digits matter more at the front: from 52817 with k = 2 it strikes 8 and 7 and
    // prints 521, but striking 5 and 8 gives 217.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            StringTokenizer tk = new StringTokenizer(br.readLine());
            String s = tk.nextToken();
            int k = Integer.parseInt(tk.nextToken());
            boolean[] gone = new boolean[s.length()];
            for (char d = '9'; d >= '0' && k > 0; d--) {
                for (int i = 0; i < s.length() && k > 0; i++) {
                    if (s.charAt(i) == d) {
                        gone[i] = true;
                        k--;
                    }
                }
            }
            StringBuilder r = new StringBuilder();
            for (int i = 0; i < s.length(); i++) {
                if (!gone[i] && !(r.length() == 0 && s.charAt(i) == '0')) r.append(s.charAt(i));
            }
            out.append(r.length() == 0 ? "0" : r.toString()).append('\n');
        }
        System.out.print(out);
    }
}
