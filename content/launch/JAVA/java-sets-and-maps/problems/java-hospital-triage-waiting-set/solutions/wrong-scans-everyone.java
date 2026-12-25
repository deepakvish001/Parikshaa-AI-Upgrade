import java.io.*;
import java.util.*;

public class Main {
    static class Patient {
        final String id;
        final int no;
        int severity;

        Patient(String id, int severity, int no) {
            this.id = id;
            this.severity = severity;
            this.no = no;
        }
    }

    static class Triage {
        private final TreeSet<Patient> queue = new TreeSet<>((a, b) ->
                a.severity != b.severity ? Integer.compare(a.severity, b.severity) : Integer.compare(a.no, b.no));
        private final Map<String, Patient> byId = new HashMap<>();
        private int count = 0;

        void add(String id, int severity) {
            Patient p = new Patient(id, severity, count++);
            byId.put(id, p);
            queue.add(p);
        }

        void change(String id, int severity) {
            Patient p = byId.get(id);
            if (p == null) return;
            queue.remove(p);
            p.severity = severity;
            queue.add(p);
        }

        void leave(String id) {
            Patient p = byId.remove(id);
            if (p != null) queue.remove(p);
        }

        String next() {
            if (queue.isEmpty()) return "none";
            return call(queue.ceiling(new Patient("", queue.last().severity, -1)));
        }

        String gentle(int s) {
            for (Patient p : queue)
                if (p.severity >= s) return call(p);
            return "none";
        }

        private String call(Patient p) {
            if (p == null) return "none";
            queue.remove(p);
            byId.remove(p.id);
            return p.id;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Triage room = new Triage();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("add")) {
                String id = in.next();
                room.add(id, in.nextInt());
            } else if (op.equals("change")) {
                String id = in.next();
                room.change(id, in.nextInt());
            } else if (op.equals("leave")) {
                room.leave(in.next());
            } else if (op.equals("next")) {
                out.append(room.next()).append('\n');
            } else {
                out.append(room.gentle(in.nextInt())).append('\n');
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
