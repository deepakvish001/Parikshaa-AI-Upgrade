import java.io.*;
import java.util.*;

interface AttendanceStore {
    void save(int day, int roll);

    boolean has(int day, int roll);

    List<Integer> rolls(int day);
}

class MemoryStore implements AttendanceStore {
    private final Map<Integer, List<Integer>> rows = new HashMap<>();

    public void save(int day, int roll) { rows.computeIfAbsent(day, d -> new ArrayList<>()).add(roll); }

    public boolean has(int day, int roll) { return rolls(day).contains(roll); }

    public List<Integer> rolls(int day) { return new ArrayList<>(rows.getOrDefault(day, List.of())); }
}

class AttendanceApp {
    private final AttendanceStore store;

    AttendanceApp(AttendanceStore store) { this.store = store; }

    boolean mark(int day, int roll) {
        if (store.has(day, roll)) return false;
        store.save(day, roll);
        return true;
    }

    int present(int day) { return store.rolls(day).size(); }

    List<Integer> absent(int day, int size) {
        Set<Integer> there = new HashSet<>(store.rolls(day));
        List<Integer> answer = new ArrayList<>();
        for (int r = 1; r <= size; r++) {
            if (!there.contains(r)) answer.add(r);
        }
        return answer;
    }
}

// ---- The program around your classes. ----
class BookStore implements AttendanceStore {
    private final List<int[]> lines = new ArrayList<>();

    public void save(int day, int roll) { lines.add(0, new int[] {day, roll}); }

    public boolean has(int day, int roll) { return rolls(day).contains(roll); }

    public List<Integer> rolls(int day) {
        List<Integer> answer = new ArrayList<>();
        for (int[] line : lines) if (line[0] == day) answer.add(line[1]);
        return answer;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, AttendanceStore> stores = new HashMap<>();
        Map<String, AttendanceApp> apps = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), app = in.next();
            if (name.equals("open") || name.equals("share")) {
                String word = in.next();
                AttendanceStore store = name.equals("share") ? stores.get(word)
                        : word.equals("memory") ? new MemoryStore() : new BookStore();
                stores.put(app, store);
                apps.put(app, new AttendanceApp(store));
                continue;
            }
            int day = in.nextInt();
            if (name.equals("present")) {
                out.append(apps.get(app).present(day)).append('\n');
                continue;
            }
            int number = in.nextInt();
            if (name.equals("put")) {
                if (!stores.get(app).has(day, number)) stores.get(app).save(day, number);
            } else if (name.equals("mark")) {
                out.append(apps.get(app).mark(day, number) ? "yes\n" : "no\n");
            } else {
                StringJoiner line = new StringJoiner(" ");
                line.setEmptyValue("-");
                for (int r : apps.get(app).absent(day, number)) line.add(String.valueOf(r));
                out.append(line).append('\n');
            }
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
