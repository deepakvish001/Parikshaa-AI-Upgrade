import java.io.*;
import java.util.*;

class Innings implements Comparable<Innings> {
    final String name;
    final int runs, balls;

    Innings(String name, int runs, int balls) {
        this.name = name;
        this.runs = runs;
        this.balls = balls;
    }

    @Override
    public int compareTo(Innings other) {
        if (runs != other.runs) return Integer.compare(runs, other.runs);
        return Integer.compare(other.balls, balls);
    }

    @Override
    public String toString() {
        return name + " " + runs + " " + balls;
    }
}

class TailInnings extends Innings {
    TailInnings(String name, int runs, int balls) {
        super(name, runs, balls);
    }
}

class Main {
    static <T extends Comparable<? super T>> T runnerUp(List<T> items) {
        T best = null;
        T second = null;
        for (T item : items) {
            if (best == null) {
                best = item;
            } else if (item.compareTo(best) == 1) {
                second = best;
                best = item;
            } else if (item.compareTo(best) == -1 && (second == null || item.compareTo(second) == 1)) {
                second = item;
            }
        }
        return second;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String kind = in.next();
            int k = in.nextInt();
            Object answer;
            if (kind.equals("N")) {
                List<Integer> list = new ArrayList<>();
                for (int i = 0; i < k; i++) list.add(in.nextInt());
                Integer found = runnerUp(list);
                answer = found;
            } else if (kind.equals("W")) {
                List<String> list = new ArrayList<>();
                for (int i = 0; i < k; i++) list.add(in.next());
                String found = runnerUp(list);
                answer = found;
            } else if (kind.equals("I")) {
                List<Innings> list = new ArrayList<>();
                for (int i = 0; i < k; i++) list.add(new Innings(in.next(), in.nextInt(), in.nextInt()));
                Innings found = runnerUp(list);
                answer = found;
            } else {
                List<TailInnings> list = new ArrayList<>();
                for (int i = 0; i < k; i++) list.add(new TailInnings(in.next(), in.nextInt(), in.nextInt()));
                TailInnings found = runnerUp(list);
                answer = found;
            }
            out.append(answer == null ? "none" : answer.toString()).append('\n');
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
