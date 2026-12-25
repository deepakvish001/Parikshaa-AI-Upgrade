import java.io.*;
import java.util.*;

public class Main {
    static String noticeLine(String[] raw) {
        List<String> names = new ArrayList<>();
        for (String row : raw) {
            String name = row;
            name.strip();
            if (!name.isEmpty()) names.add(name);
        }
        if (names.isEmpty()) return "(nobody)";
        return String.join(" | ", names);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int k = Integer.parseInt(br.readLine().trim());
        String[] raw = new String[k];
        for (int i = 0; i < k; i++) {
            String row = br.readLine();
            raw[i] = row == null ? "" : row;
        }
        System.out.println(noticeLine(raw));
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
