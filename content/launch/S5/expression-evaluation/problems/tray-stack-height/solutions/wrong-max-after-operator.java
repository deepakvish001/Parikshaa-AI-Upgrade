import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String s = br.readLine().trim();
            int height = 0, best = 0;
            boolean ok = true;
            for (char c : s.toCharArray()) {
                if ("+-*/".indexOf(c) >= 0) {
                    if (height < 2) { ok = false; break; }
                    height--;
                    // Mistake: measures the stack only after an operator has worked,
                    // when it has already shrunk; the fullest moment is just before.
                    best = Math.max(best, height);
                } else {
                    height++;
                }
            }
            if (!ok || height != 1) out.append("INVALID\n");
            else out.append(Math.max(best, 1)).append('\n');
        }
        System.out.print(out);
    }
}
