import java.io.*;
import java.util.*;

public class Main {
    static int limit, secret, style;
    static boolean lied = false;
    static int[] state;  // for each number: 0 fits without a false no, 1 needs one false no, 2 is out
    static List<int[]> asked = new ArrayList<>();

    // Is Nani's number on this list?
    static boolean ask(int[] numbers) {
        if (asked.size() == limit) {
            System.out.println("Too many questions");
            System.exit(0);
        }
        asked.add(numbers.clone());
        int n = state.length - 1;
        boolean[] read = new boolean[n + 1];
        for (int v : numbers) read[v] = true;
        boolean yes;
        if (secret > 0) {
            yes = read[secret];
            if (yes && style > 0 && asked.size() >= style && !lied) {
                yes = false;
                lied = true;
            }
        } else {
            // she keeps the side that looks harder for you
            int weight = style > 0 ? style : limit - asked.size() + 1, balance = 0;
            for (int v = 1; v <= n; v++) {
                if (state[v] == 0) balance += read[v] ? weight - 1 : -weight;
                if (state[v] == 1) balance += read[v] ? 1 : -1;
            }
            yes = balance > 0;
        }
        for (int v = 1; v <= n; v++) {
            if (yes && !read[v]) state[v] = 2;
            if (!yes && read[v]) state[v] = Math.min(2, state[v] + 1);
        }
        return yes;
    }

    // Return the number. Call ask(numbers) at most q times.
    static int findNumber(int n, int q) {
        int[][] room = new int[q + 1][n + 1], pick = new int[q + 1][n + 1];
        for (int[] row : room) Arrays.fill(row, -1);
        room[0][0] = 1;
        room[0][1] = 0;
        for (int r = 1; r <= q; r++) {
            int[] before = room[r - 1];
            for (int a = 0; a <= n; a++) {
                for (int x = 0; x <= a; x++) {
                    if (before[x] < 0 || before[a - x] < x) continue;
                    int now = before[x] + before[a - x] - x;
                    if (now > room[r][a]) {
                        room[r][a] = now;
                        pick[r][a] = x;
                    }
                }
            }
        }
        List<Integer> fresh = new ArrayList<>(), used = new ArrayList<>();
        for (int v = 1; v <= n; v++) fresh.add(v);
        int left = q;
        while (fresh.size() + used.size() > 1) {
            int x = pick[left][fresh.size()];
            left--;
            int y = Math.min(used.size(), room[left][x]);
            List<Integer> readFresh = new ArrayList<>(fresh.subList(0, x)), readUsed = new ArrayList<>(used.subList(0, y));
            int[] numbers = new int[x + y];
            for (int i = 0; i < x; i++) numbers[i] = readFresh.get(i);
            for (int i = 0; i < y; i++) numbers[x + i] = readUsed.get(i);
            boolean yes = ask(numbers);  // viz: ask
            if (yes) {
                fresh = readFresh;
                used = readUsed;
            } else {
                fresh = new ArrayList<>(fresh.subList(x, fresh.size()));
                used = new ArrayList<>(used.subList(y, used.size()));
                used.addAll(readFresh);
            }
        }
        return fresh.isEmpty() ? used.get(0) : fresh.get(0);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        limit = in.nextInt();
        secret = in.nextInt();
        style = in.nextInt();
        state = new int[n + 1];
        int answer = findNumber(n, limit);
        StringBuilder out = new StringBuilder();
        out.append(answer).append('\n').append(asked.size()).append('\n');
        for (int[] numbers : asked) {
            out.append(numbers.length);
            for (int v : numbers) out.append(' ').append(v);
            out.append('\n');
        }
        System.out.print(out);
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
