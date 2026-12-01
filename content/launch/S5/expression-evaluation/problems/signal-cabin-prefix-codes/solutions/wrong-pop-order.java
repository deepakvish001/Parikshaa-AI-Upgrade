import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String s = br.readLine().trim();
            ArrayDeque<String> stk = new ArrayDeque<>();
            for (char c : s.toCharArray()) {
                if ("+-*/^".indexOf(c) >= 0) {
                    String first = stk.pop();
                    String second = stk.pop();
                    // Mistake: writes the operands in the order they came off the stack (right one first).
                    stk.push(c + first + second);
                } else {
                    stk.push(String.valueOf(c));
                }
            }
            out.append(stk.peek()).append('\n');
        }
        System.out.print(out);
    }
}
