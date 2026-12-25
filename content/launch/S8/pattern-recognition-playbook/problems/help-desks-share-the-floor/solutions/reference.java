import java.io.*;
import java.util.*;

public class Main {
    static int[] busiestDesk(String[] grid) {
        int r = grid.length, c = grid[0].length(), wide = c + 2;
        char[] cells = new char[(r + 2) * wide];
        Arrays.fill(cells, '#');
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++) cells[(i + 1) * wide + j + 1] = grid[i].charAt(j);
        int[] owner = new int[cells.length];
        int[] queue = new int[cells.length];
        int tail = 0;
        for (int i = 0; i < cells.length; i++)
            if (cells[i] == 'D') {
                queue[tail++] = i;
                owner[i] = tail;
            }
        int desks = tail;
        for (int head = 0; head < tail; head++) {
            int at = queue[head];
            int number = owner[at];  // viz: take
            for (int nxt : new int[] {at - wide, at - 1, at + 1, at + wide})
                if (owner[nxt] == 0 && cells[nxt] == '.') {
                    owner[nxt] = number;
                    queue[tail++] = nxt;
                }
        }
        int[] total = new int[desks + 1];
        for (int i = 0; i < tail; i++) total[owner[queue[i]]]++;
        int best = 1;
        for (int k = 2; k <= desks; k++)
            if (total[k] > total[best]) best = k;
        return new int[] {best, total[best]};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt();
        in.nextInt();
        String[] grid = new String[r];
        for (int i = 0; i < r; i++) grid[i] = in.next();
        int[] answer = busiestDesk(grid);
        System.out.println(answer[0] + " " + answer[1]);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
