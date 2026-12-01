import java.io.*;
import java.util.*;

public class Main {
    // Wrong: undo pops without checking that there is anything to undo. On an empty
    // ArrayDeque, pop() throws NoSuchElementException. (redo is checked, undo is not.)
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(br.readLine().trim());
        int score = 0, wk = 0;
        Deque<Integer> undoSt = new ArrayDeque<>(), redoSt = new ArrayDeque<>();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            StringTokenizer tk = new StringTokenizer(br.readLine());
            String cmd = tk.nextToken();
            if (cmd.equals("run") || cmd.equals("out")) {
                int a = cmd.equals("run") ? Integer.parseInt(tk.nextToken()) : 7;
                if (a == 7) wk++; else score += a;
                undoSt.push(a);
                redoSt.clear();
            } else if (cmd.equals("undo")) {
                int a = undoSt.pop();
                if (a == 7) wk--; else score -= a;
                redoSt.push(a);
            } else if (!redoSt.isEmpty()) {
                int a = redoSt.pop();
                if (a == 7) wk++; else score += a;
                undoSt.push(a);
            }
            out.append(score).append('/').append(wk).append('\n');
        }
        System.out.print(out);
    }
}
