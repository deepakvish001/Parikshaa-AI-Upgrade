import java.io.*;
import java.util.*;

class Patient {
    final String name;
    final int danger;
    final Integer checked;

    Patient(String name, int danger, Integer checked) {
        this.name = name;
        this.danger = danger;
        this.checked = checked;
    }
}

class WaitingRoom {
    private final Comparator<Patient> order = Comparator.comparingInt((Patient p) -> p.danger).reversed()
            .thenComparing(p -> p.checked, Comparator.nullsFirst(Comparator.<Integer>naturalOrder()))
            .thenComparing(p -> p.name);
    private final ArrayList<Patient> list = new ArrayList<>();

    void arrive(String name, int danger, Integer checked) {
        list.add(new Patient(name, danger, checked));
    }

    String call() {
        if (list.isEmpty()) return null;
        int at = 0;
        for (int i = 1; i < list.size(); i++) if (order.compare(list.get(i), list.get(at)) < 0) at = i;
        return list.remove(at).name;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        WaitingRoom room = new WaitingRoom();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            if (in.next().equals("arrive")) {
                String name = in.next();
                int danger = in.nextInt();
                String when = in.next();
                room.arrive(name, danger, when.equals("-") ? null : Integer.valueOf(when));
            } else {
                String got = room.call();
                out.append(got == null ? "none" : got).append('\n');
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
