import java.io.*;
import java.util.*;

public class Main {
    static void rearrange(LinkedList<Integer> line, int a, int b) {
        List<Integer> boarded = new ArrayList<>();
        while (!line.isEmpty()) {
            for (int i = 0; i < a && !line.isEmpty(); i++) boarded.add(line.removeFirst());
            int at = boarded.size();
            for (int i = 0; i < b && !line.isEmpty(); i++) boarded.add(at, line.removeLast());
        }
        line.addAll(boarded);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), a = in.nextInt(), b = in.nextInt();
        LinkedList<Integer> line = new LinkedList<>();
        for (int i = 0; i < n; i++) line.add(in.nextInt());
        rearrange(line, a, b);
        StringBuilder out = new StringBuilder();
        for (int ticket : line) out.append(ticket).append(' ');
        System.out.println(out.toString().trim());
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
