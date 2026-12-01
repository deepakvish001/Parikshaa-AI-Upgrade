import java.io.*;
import java.util.*;

public class Main {
    // WRONG: the answer array starts at 0 and only a car that gives up is set to -1.
    // A car still waiting when the register ends keeps the default 0.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        int c = Integer.parseInt(st.nextToken()), q = Integer.parseInt(st.nextToken());
        long[] got = new long[q + 1];
        int[] state = new int[q + 1];
        ArrayDeque<Integer> line = new ArrayDeque<>();
        int cars = 0, freeSpaces = c;
        for (int i = 0; i < q; i++) {
            st = new StringTokenizer(br.readLine());
            String type = st.nextToken();
            if (type.equals("A")) {
                long t = Long.parseLong(st.nextToken());
                int x = ++cars;
                if (freeSpaces > 0) {
                    freeSpaces--;
                    state[x] = 2;
                    got[x] = t;
                } else {
                    state[x] = 1;
                    line.addLast(x);
                }
            } else {
                int x = Integer.parseInt(st.nextToken());
                long t = Long.parseLong(st.nextToken());
                if (state[x] == 1) {
                    state[x] = 3;
                    got[x] = -1;
                    continue;
                }
                state[x] = 3;
                while (!line.isEmpty() && state[line.peekFirst()] == 3) line.pollFirst();
                if (!line.isEmpty()) {
                    int y = line.pollFirst();
                    state[y] = 2;
                    got[y] = t;
                } else {
                    freeSpaces++;
                }
            }
        }
        StringBuilder out = new StringBuilder();
        for (int x = 1; x <= cars; x++) out.append(got[x]).append('\n');
        System.out.print(out);
    }
}
