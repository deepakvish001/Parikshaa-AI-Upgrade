import java.io.*;
import java.util.*;

public class Main {
    static String clean(String raw) {
        return raw.strip();
    }

    static class RosterOrder implements Comparator<String> {
        public int compare(String a, String b) {
            int c = a.toLowerCase(Locale.ROOT).compareTo(b.toLowerCase(Locale.ROOT));
            return c != 0 ? c : a.compareTo(b);
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        TreeSet<String> roster = new TreeSet<>(new RosterOrder());
        for (int i = 0; i < n; i++) roster.add(clean(br.readLine().replace('_', ' ')));
        System.out.println(roster.size());
        System.out.println(String.join(" | ", roster));
        System.out.println(roster.first().compareTo(roster.last()));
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
