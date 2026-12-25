import java.io.*;
import java.util.*;

public class Main {
    // join(g): the next person, of group g, arrives. serve(): the person served, or -1.
    static class SlipLine {
        static class Slip {
            int group;
            int written;
            ArrayDeque<Integer> waiting = new ArrayDeque<>();
        }

        int k;
        int person = 0;
        ArrayDeque<Slip> line = new ArrayDeque<>();
        HashMap<Integer, Slip> newest = new HashMap<>();

        SlipLine(int limit) {
            k = limit;
        }

        void join(int g) {
            int num = ++person;
            Slip slip = newest.get(g);
            if (slip == null || slip.written == k || slip.waiting.isEmpty()) {
                slip = new Slip();
                slip.group = g;
                newest.put(g, slip);
                line.add(slip);
            }
            slip.written++;
            slip.waiting.add(num);  // viz: join
        }

        int serve() {
            if (line.isEmpty()) return -1;
            Slip front = line.peek();
            int who = front.waiting.poll();
            if (front.waiting.isEmpty()) {
                line.poll();  // viz: leave
            }
            return who;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        SlipLine counter = new SlipLine(in.nextInt());
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            if (in.next().equals("J")) counter.join(in.nextInt());
            else out.append(counter.serve()).append('\n');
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
