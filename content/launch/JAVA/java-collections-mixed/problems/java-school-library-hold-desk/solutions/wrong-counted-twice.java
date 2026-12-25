import java.io.*;
import java.util.*;

public class Main {
    static class Desk {
        private final Map<String, Integer> free = new HashMap<>();
        private final Map<String, LinkedHashSet<String>> lines = new HashMap<>();
        private final Map<String, TreeSet<String>> held = new HashMap<>();
        private final Map<String, Integer> used = new HashMap<>();

        private LinkedHashSet<String> line(String title) {
            return lines.computeIfAbsent(title, x -> new LinkedHashSet<>());
        }

        private TreeSet<String> own(String member) {
            return held.computeIfAbsent(member, x -> new TreeSet<>());
        }

        String copy(String title) {
            Iterator<String> it = line(title).iterator();
            if (!it.hasNext()) {
                free.merge(title, 1, Integer::sum);
                return "shelf";
            }
            String member = it.next();
            it.remove();
            used.merge(member, 1, Integer::sum);
            own(member).add(title);
            return member;
        }

        String borrow(String member, String title) {
            if (own(member).contains(title) || line(title).contains(member) || used.getOrDefault(member, 0) == 3) return "no";
            used.merge(member, 1, Integer::sum);
            if (free.getOrDefault(title, 0) > 0) {
                free.merge(title, -1, Integer::sum);
                own(member).add(title);
                return "got";
            }
            line(title).add(member);
            return "wait";
        }

        String giveBack(String member, String title) {
            if (!own(member).remove(title)) return "no";
            used.merge(member, -1, Integer::sum);
            return copy(title);
        }

        boolean cancel(String member, String title) {
            if (!line(title).remove(member)) return false;
            used.merge(member, -1, Integer::sum);
            return true;
        }

        List<String> books(String member) {
            return List.copyOf(own(member));
        }

        int waiting(String title) {
            return line(title).size();
        }

        String first(String title) {
            Iterator<String> it = line(title).iterator();
            return it.hasNext() ? it.next() : "-";
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Desk desk = new Desk();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("c")) out.append(desk.copy(in.next()));
            else if (op.equals("l")) {
                List<String> books = desk.books(in.next());
                out.append(books.isEmpty() ? "-" : String.join(" ", books));
            } else if (op.equals("w")) {
                String t = in.next();
                out.append(desk.waiting(t)).append(' ').append(desk.first(t));
            } else {
                String m = in.next(), t = in.next();
                if (op.equals("b")) out.append(desk.borrow(m, t));
                else if (op.equals("r")) out.append(desk.giveBack(m, t));
                else out.append(desk.cancel(m, t) ? "yes" : "no");
            }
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
