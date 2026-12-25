import java.io.*;
import java.util.*;

// Write the generic class SmallCache<K, V> here.
class SmallCache<K, V> {
    SmallCache(int capacity) {}
    V get(K key) { return null; }
    K put(K key, V value) { return null; }
    int size() { return 0; }
}

class Main {
    static void show(StringBuilder out, Object value, String missing) {
        out.append(value == null ? missing : value.toString()).append('\n');
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int c = in.nextInt();
        int q = in.nextInt();
        SmallCache<Integer, Integer> platforms = new SmallCache<>(c);
        SmallCache<String, String> drivers = new SmallCache<>(c);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String word = in.next();
            if (word.equals("P")) show(out, platforms.put(in.nextInt(), in.nextInt()), "-");
            else if (word.equals("G")) show(out, platforms.get(in.nextInt()), "none");
            else if (word.equals("N")) show(out, drivers.put(in.next(), in.next()), "-");
            else show(out, drivers.get(in.next()), "none");
        }
        out.append(platforms.size()).append(' ').append(drivers.size());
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
