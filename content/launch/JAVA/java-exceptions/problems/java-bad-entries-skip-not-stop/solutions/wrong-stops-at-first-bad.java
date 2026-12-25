import java.io.*;
import java.util.*;

public class Main {
    static int whole(String text, int high, String reason) {
        try {
            int x = Integer.parseInt(text);
            if (x >= 1 && x <= high) return x;
        } catch (NumberFormatException e) {
            throw new IllegalArgumentException(reason);
        }
        throw new IllegalArgumentException(reason);
    }

    static List<String> enter(String[] lines, long[] paid) {
        List<String> errors = new ArrayList<>();
        int i = 0;
        try {
            for (; i < lines.length; i++) {
                List<int[]> found = new ArrayList<>();
                for (String item : lines[i].split(",", -1)) {
                    String[] part = item.split(":", -1);
                    if (part.length != 2) throw new IllegalArgumentException("format");
                    int room = whole(part[0], paid.length - 1, "room");
                    int amount = whole(part[1], 5000, "amount");
                    found.add(new int[] {room, amount});
                }
                for (int[] f : found) paid[f[0]] += f[1];
            }
        } catch (IllegalArgumentException e) {
            errors.add("line " + (i + 1) + ": " + e.getMessage());
        }
        return errors;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int rooms = in.nextInt();
        String[] lines = new String[n];
        for (int i = 0; i < n; i++) lines[i] = in.next();
        long[] paid = new long[rooms + 1];
        List<String> errors = enter(lines, paid);
        StringBuilder out = new StringBuilder();
        for (String s : errors) out.append(s).append('\n');
        out.append("accepted ").append(n - errors.size()).append('\n');
        long total = 0;
        for (long x : paid) total += x;
        out.append("total ").append(total).append('\n');
        out.append("rooms");
        for (int r = 1; r <= rooms; r++) out.append(' ').append(paid[r]);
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
