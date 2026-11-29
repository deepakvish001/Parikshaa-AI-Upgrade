import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        int m = Integer.parseInt(st.nextToken());
        // ArrayDeque: pollFirst() and addLast() are both O(1).
        ArrayDeque<String> line = new ArrayDeque<>(n);
        st = new StringTokenizer(br.readLine());
        for (int i = 0; i < n; i++) line.addLast(st.nextToken());
        long shift = 0;
        st = new StringTokenizer(br.readLine());
        for (int i = 0; i < m; i++) {
            // Long.parseLong, not StreamTokenizer: its double nval cannot hold every k up to 10^18 exactly.
            long k = Long.parseLong(st.nextToken());
            shift = (shift + k % n) % n;                // viz: round
        }
        for (long j = 0; j < shift; j++) {
            String moved = line.pollFirst();
            line.addLast(moved);                        // viz: move
        }
        StringBuilder out = new StringBuilder();
        out.append(String.join(" ", line)).append('\n');   // viz: answer
        System.out.print(out);
    }
}
