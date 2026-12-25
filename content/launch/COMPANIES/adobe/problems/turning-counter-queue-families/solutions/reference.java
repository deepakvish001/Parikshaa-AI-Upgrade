import java.io.*;
import java.util.*;

public class Main {
    static class TicketLine {
        static class Group {
            String name;
            long count;
            Group(String name, long count) {
                this.name = name;
                this.count = count;
            }
        }
        java.util.ArrayDeque<Group> groups = new java.util.ArrayDeque<>();
        long people = 0;
        boolean turned = false;

        long join(String name, long k) {
            Group back = turned ? groups.peekFirst() : groups.peekLast();
            if (back != null && back.name.equals(name)) back.count += k;
            else if (turned) groups.addFirst(new Group(name, k));
            else groups.addLast(new Group(name, k));
            people += k;  // viz: join
            return people;
        }

        String serve(long k) {
            if (k > people) return "";
            people -= k;
            String last = "";
            while (k > 0) {
                Group g = turned ? groups.peekLast() : groups.peekFirst();
                last = g.name;
                long take = Math.min(k, g.count);
                k -= take;
                g.count -= take;  // viz: serve
                if (g.count == 0) {
                    if (turned) groups.pollLast();
                    else groups.pollFirst();
                }
            }
            return last;
        }

        long quit(long k) {
            if (k > people) return -1;
            people -= k;
            while (k > 0) {
                Group g = turned ? groups.peekFirst() : groups.peekLast();
                long take = Math.min(k, g.count);
                k -= take;
                g.count -= take;
                if (g.count == 0) {
                    if (turned) groups.pollFirst();
                    else groups.pollLast();
                }
            }
            return people;
        }

        String turn() {
            turned = !turned;  // viz: turn
            if (groups.isEmpty()) return "EMPTY";
            return (turned ? groups.peekLast() : groups.peekFirst()).name;
        }

        String front() {
            if (groups.isEmpty()) return "EMPTY";
            Group g = turned ? groups.peekLast() : groups.peekFirst();
            return g.name + " " + g.count;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        TicketLine line = new TicketLine();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String cmd = in.next();
            if (cmd.equals("JOIN")) {
                String name = in.next();
                out.append(line.join(name, in.nextLong()));
            } else if (cmd.equals("SERVE")) {
                String last = line.serve(in.nextLong());
                out.append(last.isEmpty() ? "NOT ENOUGH" : last);
            } else if (cmd.equals("QUIT")) {
                long left = line.quit(in.nextLong());
                out.append(left < 0 ? "NOT ENOUGH" : String.valueOf(left));
            } else if (cmd.equals("TURN")) {
                out.append(line.turn());
            } else {
                out.append(line.front());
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
