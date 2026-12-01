import java.io.*;
import java.util.*;

public class Main {
    static int precOf(char c) {
        if (c == '+' || c == '-') return 1;
        if (c == '*' || c == '/') return 2;
        if (c == '^') return 3;
        return 4;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder all = new StringBuilder();
        while (t-- > 0) {
            String s = br.readLine().trim();
            int n = s.length();
            int[] L = new int[n], R = new int[n], stk = new int[n];
            boolean[] wrap = new boolean[n];
            Arrays.fill(L, -1);
            int top = 0;
            for (int i = 0; i < n; i++) {
                char c = s.charAt(i);
                if (precOf(c) < 4) {
                    int b = stk[--top], a = stk[--top];
                    L[i] = a; R[i] = b;
                    // Mistake: treats ^ like the other operators (left to right),
                    // so a^(b^c) gets brackets it does not need and (a^b)^c loses the ones it needs.
                    wrap[a] = precOf(s.charAt(a)) < precOf(c);
                    wrap[b] = precOf(s.charAt(b)) <= precOf(c);
                }
                stk[top++] = i;
            }
            StringBuilder out = new StringBuilder();
            int[] todo = new int[3 * n + 3];
            int tt = 0;
            todo[tt++] = stk[0];
            while (tt > 0) {
                int x = todo[--tt];
                if (x == -1) out.append(')');
                else if (x < -1) out.append(s.charAt(-2 - x));
                else {
                    if (wrap[x]) { out.append('('); todo[tt++] = -1; }
                    if (L[x] == -1) out.append(s.charAt(x));
                    else { todo[tt++] = R[x]; todo[tt++] = -2 - x; todo[tt++] = L[x]; }
                }
            }
            all.append(out).append('\n');
        }
        System.out.print(all);
    }
}
