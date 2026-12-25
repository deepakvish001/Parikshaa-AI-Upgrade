import java.io.*;
import java.util.*;

public class Main {
    static final int SIZE = 1 << 16;

    static class Line {
        int[] tree = new int[SIZE + 1];
        int total;

        void change(int i, int d) {
            total += d;
            for (; i <= SIZE; i += i & -i) tree[i] += d;
        }

        int upto(int i) {
            int s = 0;
            for (; i > 0; i &= i - 1) s += tree[i];
            return s;
        }

        int kth(int k) {
            int i = 0;
            for (int step = SIZE; step > 0; step >>= 1)
                if (i + step <= SIZE && tree[i + step] < k) {
                    i += step;
                    k -= tree[i];
                }
            return i + 1;
        }
    }

    static class BusDesk {
        int n, w, nextSeat = 1, confirmed, cancelled, count;
        java.util.PriorityQueue<Integer> freed = new java.util.PriorityQueue<>();
        Line[] lines = {new Line(), new Line()};
        String[] names = new String[50005];
        int[] senior = new int[50005], seats = new int[50005];
        char[] state = new char[50005];

        int waiting() {
            return lines[0].total + lines[1].total;
        }

        int place(int i) {
            return (senior[i] == 1 ? 0 : lines[1].total) + lines[senior[i]].upto(i);
        }

        BusDesk(int seatCount, int limit) {
            n = seatCount;
            w = limit;
        }

        String book(String name, int old) {
            int seat = 0;
            if (!freed.isEmpty()) {
                seat = freed.poll();
            } else if (nextSeat <= n) {
                seat = nextSeat++;
            } else if (waiting() >= w) {
                return "SOLD OUT";
            }
            int i = ++count;
            names[i] = name;
            senior[i] = old;
            seats[i] = seat;
            state[i] = seat > 0 ? 'C' : 'W';  // viz: book
            if (seat > 0) {
                confirmed++;
                return "CONFIRMED " + i + " " + seat;
            }
            lines[old].change(i, 1);
            return "WAITING " + i + " " + place(i);
        }

        String cancel(int i) {
            if (i > count) return "NOT FOUND";
            if (state[i] == 'X') return "ALREADY CANCELLED";
            char before = state[i];
            state[i] = 'X';  // viz: cancel
            cancelled++;
            String done = "CANCELLED " + i;
            if (before == 'W') {
                lines[senior[i]].change(i, -1);
                return done;
            }
            confirmed--;
            int seat = seats[i];
            if (waiting() == 0) {
                freed.add(seat);
                return done;
            }
            int group = lines[1].total > 0 ? 1 : 0;
            int first = lines[group].kth(1);
            lines[group].change(first, -1);
            state[first] = 'C';
            seats[first] = seat;
            confirmed++;
            return done + " MOVED " + first + " " + seat;
        }

        String status(int i) {
            if (i > count) return "NOT FOUND";
            if (state[i] == 'C') return "CONFIRMED " + seats[i];
            if (state[i] == 'W') return "WAITING " + place(i);
            return "CANCELLED";
        }

        String at(int k) {
            if (k > waiting()) return "NOBODY";
            int old = lines[1].total;
            int i = k <= old ? lines[1].kth(k) : lines[0].kth(k - old);
            return i + " " + names[i];
        }

        String report() {
            return confirmed + " " + waiting() + " " + cancelled;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), w = in.nextInt(), q = in.nextInt();
        BusDesk desk = new BusDesk(n, w);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String command = in.next();
            if (command.equals("BOOK")) {
                String name = in.next();
                out.append(desk.book(name, in.nextInt()));
            } else if (command.equals("CANCEL")) {
                out.append(desk.cancel(in.nextInt()));
            } else if (command.equals("STATUS")) {
                out.append(desk.status(in.nextInt()));
            } else if (command.equals("AT")) {
                out.append(desk.at(in.nextInt()));
            } else {
                out.append(desk.report());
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
