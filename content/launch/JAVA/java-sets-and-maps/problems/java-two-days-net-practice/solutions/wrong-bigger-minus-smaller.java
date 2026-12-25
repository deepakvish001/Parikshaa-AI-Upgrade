import java.io.*;
import java.util.*;

public class Main {
    static Set<String> read(In in) throws IOException {
        int n = in.nextInt();
        Set<String> names = new HashSet<>();
        while (n-- > 0) names.add(in.next());
        return names;
    }

    static void show(Set<String> names) {
        StringBuilder line = new StringBuilder().append(names.size());
        for (String name : new TreeSet<>(names)) line.append(' ').append(name);
        System.out.println(line);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        Set<String> monday = read(in);
        Set<String> tuesday = read(in);
        show(Attendance.both(monday, tuesday));
        show(Attendance.onlyFirst(monday, tuesday));
        show(Attendance.onlyOnce(monday, tuesday));
        show(monday);
        show(tuesday);
    }
}

class Attendance {
    static Set<String> both(Set<String> a, Set<String> b) {
        Set<String> result = new HashSet<>(a);
        result.retainAll(b);
        return result;
    }

    static Set<String> onlyFirst(Set<String> a, Set<String> b) {
        boolean swap = a.size() < b.size();
        Set<String> result = new HashSet<>(swap ? b : a);
        result.removeAll(swap ? a : b);
        return result;
    }

    static Set<String> onlyOnce(Set<String> a, Set<String> b) {
        Set<String> result = onlyFirst(a, b);
        result.addAll(onlyFirst(b, a));
        return result;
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
