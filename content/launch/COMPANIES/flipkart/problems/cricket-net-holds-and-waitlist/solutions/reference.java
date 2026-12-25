import java.io.*;
import java.util.*;

public class Main {
    static class Academy {
        private static final int HELD = 1, PAID = 2, WAITING = 3, EXPIRED = 4, BUMPED = 5, CANCELLED = 6;
        private static final String[] WORDS = {"ERR NO_BOOKING", "HELD", "PAID", "WAITING", "EXPIRED", "BUMPED", "CANCELLED"};
        private final long hold;
        private int freeNets;
        private final int[] state = new int[100005], prio = new int[100005], total = new int[7];
        private final long[] ends = new long[100005];
        private final ArrayDeque<Integer> due = new ArrayDeque<>();
        private final List<ArrayDeque<Integer>> stacks = new ArrayList<>(), queues = new ArrayList<>();

        private void moveTo(int x, int s) {
            if (state[x] != 0) total[state[x]]--;
            state[x] = s;
            total[s]++;
        }

        private void startHold(int x, long at) {
            moveTo(x, HELD);
            ends[x] = at + hold;
            due.addLast(x);
            stacks.get(prio[x]).addLast(x);
        }

        private void release(long at) {
            for (int p = 3; p >= 1; p--) {
                ArrayDeque<Integer> queue = queues.get(p);
                while (!queue.isEmpty()) {
                    int x = queue.pollFirst();
                    if (state[x] == WAITING) {
                        startHold(x, at);
                        return;
                    }
                }
            }
            freeNets++;
        }

        private void advance(long t) {
            while (!due.isEmpty() && ends[due.peekFirst()] <= t) {
                int x = due.pollFirst();
                if (state[x] == HELD) {
                    moveTo(x, EXPIRED);
                    release(ends[x]);
                }
            }
        }

        Academy(int c, long h) {
            hold = h;
            freeNets = c;
            for (int p = 0; p < 4; p++) {
                stacks.add(new ArrayDeque<>());
                queues.add(new ArrayDeque<>());
            }
        }

        String book(long t, int x, int pr) {
            advance(t);
            if (state[x] != 0) return "ERR DUPLICATE";
            prio[x] = pr;
            if (freeNets > 0) {
                freeNets--;
                startHold(x, t);
                return "HELD";
            }
            for (int low = 1; low < pr; low++) {
                ArrayDeque<Integer> s = stacks.get(low);
                while (!s.isEmpty() && state[s.peekLast()] != HELD) s.pollLast();
                if (!s.isEmpty()) {
                    int victim = s.pollLast();
                    moveTo(victim, BUMPED);
                    startHold(x, t);
                    return "HELD BUMPED " + victim;
                }
            }
            moveTo(x, WAITING);
            queues.get(pr).addLast(x);
            return "WAITING";
        }

        String pay(long t, int x) {
            advance(t);
            if (state[x] == 0) return "ERR NO_BOOKING";
            if (state[x] != HELD) return "ERR NOT_HELD";
            moveTo(x, PAID);
            return "OK";
        }

        String cancel(long t, int x) {
            advance(t);
            int was = state[x];
            if (was == 0) return "ERR NO_BOOKING";
            if (was != HELD && was != PAID && was != WAITING) return "ERR NOT_ACTIVE";
            moveTo(x, CANCELLED);
            if (was != WAITING) release(t);
            return "OK";
        }

        String status(long t, int x) {
            advance(t);
            return WORDS[state[x]];
        }

        String report(long t) {
            advance(t);
            return total[HELD] + " " + total[PAID] + " " + total[WAITING] + " " + total[EXPIRED] + " " + total[BUMPED];
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int c = in.nextInt();
        long h = in.nextLong();
        int q = in.nextInt();
        Academy academy = new Academy(c, h);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String cmd = in.next(), reply;
            long t = in.nextLong();
            if (cmd.equals("BOOK")) reply = academy.book(t, in.nextInt(), in.nextInt());
            else if (cmd.equals("PAY")) reply = academy.pay(t, in.nextInt());
            else if (cmd.equals("CANCEL")) reply = academy.cancel(t, in.nextInt());
            else if (cmd.equals("STATUS")) reply = academy.status(t, in.nextInt());
            else reply = academy.report(t);
            out.append(reply).append('\n');  // viz: run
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
