import java.io.*;
import java.util.*;

public class Main {
    static class SettingsLog {
        private final HashMap<Integer, TreeMap<Integer, Integer>> history = new HashMap<>();

        int change(int setting, int time, int value) {
            TreeMap<Integer, Integer> h = history.computeIfAbsent(setting, k -> new TreeMap<>());
            int old = h.isEmpty() ? -1 : h.lastEntry().getValue();
            h.put(time, value);  // viz: change
            return old;
        }

        int valueAt(int setting, int time) {
            TreeMap<Integer, Integer> h = history.get(setting);
            Map.Entry<Integer, Integer> e = h == null ? null : h.floorEntry(time);
            int found = e == null ? -1 : e.getValue();
            return found;  // viz: ask
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        SettingsLog log = new SettingsLog();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            int setting = in.nextInt();
            int time = in.nextInt();
            if (op.equals("S")) out.append(log.change(setting, time, in.nextInt())).append('\n');
            else out.append(log.valueAt(setting, time)).append('\n');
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
