import java.io.*;
import java.util.*;

public class Main {
    static class Rake implements Iterable<Integer> {
        private final int[][] coaches;
        private int coach;
        private int seat;

        Rake(int[][] coaches) {
            this.coaches = coaches;
        }

        public Iterator<Integer> iterator() {
            coach = 0;
            seat = 0;
            return new Iterator<Integer>() {
                public boolean hasNext() {
                    while (coach < coaches.length && seat == coaches[coach].length) {
                        coach++;
                        seat = 0;
                    }
                    return coach < coaches.length;
                }

                public Integer next() {
                    if (!hasNext()) throw new NoSuchElementException();
                    return coaches[coach][seat++];
                }
            };
        }
    }

    static void take(Iterator<Integer> it, StringBuilder out) {
        if (it.hasNext() && it.hasNext()) out.append(it.next()).append(' ');
        else out.append("- ");
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int c = in.nextInt(), q = in.nextInt();
        int[][] coaches = new int[c][];
        for (int i = 0; i < c; i++) {
            coaches[i] = new int[in.nextInt()];
            for (int j = 0; j < coaches[i].length; j++) coaches[i][j] = in.nextInt();
        }
        Rake rake = new Rake(coaches);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            char kind = in.next().charAt(0);
            int k = in.nextInt();
            if (kind == 'F') {
                Iterator<Integer> it = rake.iterator();
                int left = k;
                while (left > 0 && it.hasNext()) {
                    out.append(it.next()).append(' ');
                    left--;
                }
                if (left > 0) {
                    try {
                        out.append(it.next()).append(' ');
                    } catch (NoSuchElementException e) {
                        out.append("END");
                    }
                }
            } else {
                Iterator<Integer> a = rake.iterator(), b = rake.iterator();
                for (int i = 0; i < k; i++) {
                    take(a, out);
                    take(b, out);
                    take(b, out);
                }
            }
            out.append('\n');
        }
        long count = 0, sum = 0;
        for (int age : rake) {
            count++;
            sum += age;
        }
        out.append(count).append(' ').append(sum);
        System.out.println(out);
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
