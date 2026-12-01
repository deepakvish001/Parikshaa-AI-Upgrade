import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String[] tok = br.readLine().trim().split(" ");
            // Mistake: an int stack. Products pass 2147483647 and wrap around.
            int[] stk = new int[tok.length];
            int top = 0;
            for (int i = tok.length - 1; i >= 0; i--) {
                String s = tok[i];
                if (s.equals("+") || s.equals("-") || s.equals("*")) {
                    int a = stk[--top], b = stk[--top];
                    stk[top++] = s.equals("+") ? a + b : s.equals("-") ? a - b : a * b;
                } else {
                    stk[top++] = Integer.parseInt(s);
                }
            }
            out.append(stk[top - 1]).append('\n');
        }
        System.out.print(out);
    }
}
