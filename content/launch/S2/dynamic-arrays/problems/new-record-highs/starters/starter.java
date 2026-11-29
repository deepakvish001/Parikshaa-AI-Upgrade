import java.io.*;
import java.util.*;

public class Main {
    // Return a NEW list of the days (counted from 1) whose points beat every earlier day.
    // Day 1 always counts.
    static ArrayList<Integer> recordDays(ArrayList<Long> s) {
        ArrayList<Integer> days = new ArrayList<>();
        // TODO: your code here
        return days;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        ArrayList<Long> s = new ArrayList<>();
        for (int i = 0; i < n; i++) s.add(in.nextLong());
        ArrayList<Integer> days = recordDays(s);
        StringBuilder out = new StringBuilder();
        out.append(days.size()).append('\n');
        for (int i = 0; i < days.size(); i++) {
            if (i > 0) out.append(' ');
            out.append(days.get(i));
        }
        System.out.println(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
