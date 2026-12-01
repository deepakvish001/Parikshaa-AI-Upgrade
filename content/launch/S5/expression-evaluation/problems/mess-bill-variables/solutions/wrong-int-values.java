import java.io.*;
import java.util.*;

public class Main {
    static int precOf(char op) { return op == '*' ? 2 : 1; }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int m = Integer.parseInt(br.readLine().trim());
        // Mistake: values kept as int. Bills multiply past 2147483647 and wrap around.
        HashMap<String, Integer> table = new HashMap<>();
        StringBuilder out = new StringBuilder();
        while (m-- > 0) {
            String line = br.readLine().trim();
            int eq = line.indexOf('=');
            String s = line.substring(eq + 1);
            int[] nums = new int[s.length() + 1];
            char[] ops = new char[s.length() + 1];
            int nt = 0, ot = 0, i = 0, n = s.length();
            while (i < n) {
                char c = s.charAt(i);
                if (Character.isLetterOrDigit(c)) {
                    int j = i;
                    while (j < n && Character.isLetterOrDigit(s.charAt(j))) j++;
                    String tok = s.substring(i, j);
                    nums[nt++] = Character.isDigit(c) ? (int) Long.parseLong(tok) : table.get(tok);
                    i = j;
                    continue;
                }
                if (c == '(') ops[ot++] = c;
                else if (c == ')') {
                    while (ops[ot - 1] != '(') {
                        char op = ops[--ot]; int b = nums[--nt], a = nums[--nt];
                        nums[nt++] = op == '+' ? a + b : op == '-' ? a - b : a * b;
                    }
                    ot--;
                } else {
                    while (ot > 0 && ops[ot - 1] != '(' && precOf(ops[ot - 1]) >= precOf(c)) {
                        char op = ops[--ot]; int b = nums[--nt], a = nums[--nt];
                        nums[nt++] = op == '+' ? a + b : op == '-' ? a - b : a * b;
                    }
                    ops[ot++] = c;
                }
                i++;
            }
            while (ot > 0) {
                char op = ops[--ot]; int b = nums[--nt], a = nums[--nt];
                nums[nt++] = op == '+' ? a + b : op == '-' ? a - b : a * b;
            }
            table.put(line.substring(0, eq), nums[nt - 1]);
            out.append(nums[nt - 1]).append('\n');
        }
        System.out.print(out);
    }
}
