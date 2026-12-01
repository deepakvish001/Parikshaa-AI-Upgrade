import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int k = Integer.parseInt(br.readLine().trim());
        int[] prec = new int[128];
        boolean[] right = new boolean[128];
        for (int i = 0; i < k; i++) {
            String[] p = br.readLine().trim().split(" ");
            prec[p[0].charAt(0)] = Integer.parseInt(p[1]);
            right[p[0].charAt(0)] = p[2].equals("R");
        }
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder all = new StringBuilder();
        while (t-- > 0) {
            String s = br.readLine().trim();
            StringBuilder out = new StringBuilder();
            char[] ops = new char[s.length() + 1];
            int ot = 0;
            for (char c : s.toCharArray()) {
                if (c >= 'a' && c <= 'z') out.append(c);
                else if (c == '(') ops[ot++] = c;
                else if (c == ')') {
                    while (ops[ot - 1] != '(') out.append(ops[--ot]);
                    ot--;
                } else {
                    while (ot > 0 && ops[ot - 1] != '(' &&
                           (prec[ops[ot - 1]] > prec[c] || (prec[ops[ot - 1]] == prec[c] && !right[c])))
                        out.append(ops[--ot]);
                    ops[ot++] = c;
                }
            }
            // Mistake: forgets to send the operators still waiting on the stack to the output.
            all.append(out).append('\n');
        }
        System.out.print(all);
    }
}
