import java.io.*;
import java.util.*;

public class Main {
    static class StatusPlan {
        private final HashMap<Integer, TreeMap<Integer, Integer>> plan = new HashMap<>();

        int schedule(int person, int time, int status) {
            TreeMap<Integer, Integer> m = plan.computeIfAbsent(person, k -> new TreeMap<>());
            int replaced = m.put(time, status) == null ? 0 : 1;  // viz: add
            return replaced;
        }

        int cancel(int person, int time) {
            TreeMap<Integer, Integer> m = plan.get(person);
            int had = m != null && m.remove(time) != null ? 1 : 0;
            return had;  // viz: del
        }

        int statusAt(int person, int time) {
            TreeMap<Integer, Integer> m = plan.get(person);
            Map.Entry<Integer, Integer> e = m == null ? null : m.floorEntry(time);
            int found = e == null ? 0 : e.getValue();
            return found;  // viz: ask
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StatusPlan plan = new StatusPlan();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            int person = in.nextInt();
            int time = in.nextInt();
            if (op.equals("S")) out.append(plan.schedule(person, time, in.nextInt())).append('\n');
            else out.append(op.equals("C") ? plan.cancel(person, time) : plan.statusAt(person, time)).append('\n');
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
