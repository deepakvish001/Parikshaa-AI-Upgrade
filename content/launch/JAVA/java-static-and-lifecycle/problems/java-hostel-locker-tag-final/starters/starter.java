import java.io.*;
import java.util.*;

// Write the class LockerTag here: final fields, LockerTag(String owner, int[] codes), owner(), size(), code(i), LockerTag withCode(i, value).
class LockerTag {
    LockerTag(String owner, int[] codes) {}
    String owner() { return ""; }
    int size() { return 0; }
    int code(int i) { return 0; }
    LockerTag withCode(int i, int value) { return this; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        ArrayList<LockerTag> tags = new ArrayList<>();
        int[][] scratch = new int[9][];
        for (int k = 1; k <= 8; k++) scratch[k] = new int[k];
        for (int t = 0; t < q; t++) {
            String cmd = in.next();
            if (cmd.equals("make")) {
                String name = in.next();
                int k = in.nextInt();
                for (int i = 0; i < k; i++) scratch[k][i] = in.nextInt();
                tags.add(new LockerTag(name, scratch[k]));
                System.out.println(tags.size());
            } else if (cmd.equals("fix")) {
                LockerTag old = tags.get(in.nextInt() - 1);
                int i = in.nextInt();
                tags.add(old.withCode(i, in.nextInt()));
                System.out.println(tags.size());
            } else {
                LockerTag tag = tags.get(in.nextInt() - 1);
                StringBuilder line = new StringBuilder(tag.owner());
                for (int i = 0; i < tag.size(); i++) line.append(' ').append(tag.code(i));
                System.out.println(line);
            }
        }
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
