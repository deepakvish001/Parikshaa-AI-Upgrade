import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int a = in.nextInt(), b = in.nextInt(), q = in.nextInt();
        Ward first = new Ward(a);
        Ward second = new Ward(b);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int t = in.nextInt(), w = in.nextInt();
            Ward ward = w == 1 ? first : second;
            if (t == 1) out.append(ward.admit(in.next()));
            else if (t == 2) out.append(ward.discharge(in.next()));
            else out.append(ward);
            out.append('\n');
        }
        System.out.print(out);
    }
}

class Bed {
    private String name;

    boolean isEmpty() {
        return name == null;
    }

    boolean holds(String who) {
        return who.equals(name);
    }

    void put(String who) {
        name = who;
    }

    @Override
    public String toString() {
        return name == null ? "-" : name;
    }
}

class Ward {
    private final Bed[] beds;

    Ward(int n) {
        beds = new Bed[n];
        for (int i = 0; i < n; i++) beds[i] = new Bed();
    }

    private int find(String name) {
        for (int i = 0; i < beds.length; i++) {
            if (beds[i].holds(name)) return i;
        }
        return -1;
    }

    int admit(String name) {
        if (find(name) >= 0) return -1;
        for (int i = beds.length - 1; i >= 0; i--) {
            if (beds[i].isEmpty()) {
                beds[i].put(name);
                return i + 1;
            }
        }
        return -1;
    }

    int discharge(String name) {
        int i = find(name);
        if (i < 0) return -1;
        beds[i].put(null);
        return i + 1;
    }

    @Override
    public String toString() {
        StringBuilder s = new StringBuilder();
        for (int i = 0; i < beds.length; i++) {
            if (i > 0) s.append(' ');
            s.append(i + 1).append(':').append(beds[i]);
        }
        return s.toString();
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
