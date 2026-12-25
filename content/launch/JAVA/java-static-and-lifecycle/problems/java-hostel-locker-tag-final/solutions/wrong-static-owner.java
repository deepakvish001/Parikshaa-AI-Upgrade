import java.io.*;
import java.util.*;

class LockerTag {
    private static String owner;
    private final int[] codes;

    LockerTag(String owner, int[] codes) {
        this.owner = owner;
        this.codes = codes.clone();
    }

    String owner() {
        return owner;
    }

    int size() {
        return codes.length;
    }

    int code(int i) {
        return codes[i];
    }

    LockerTag withCode(int i, int value) {
        int[] copy = codes.clone();
        copy[i] = value;
        return new LockerTag(owner, copy);
    }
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
