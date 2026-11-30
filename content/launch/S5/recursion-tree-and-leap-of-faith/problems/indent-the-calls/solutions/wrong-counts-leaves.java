import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the inner call adds left + right but forgets the 1 for itself,
    // so it counts only the leaves (walk(0) and walk(1)), not every call.
    static int walk(int n, int depth, StringBuilder lines) {
        lines.append("  ".repeat(depth)).append("walk(").append(n).append(")\n");
        if (n < 2) return 1;
        int left = walk(n - 1, depth + 1, lines);
        int right = walk(n - 2, depth + 1, lines);
        return left + right;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder lines = new StringBuilder();
        for (int q = 0; q < t; q++) {
            int n = Integer.parseInt(br.readLine().trim());
            int calls = walk(n, 0, lines);
            lines.append("calls: ").append(calls).append('\n');
        }
        System.out.print(lines);
    }
}
