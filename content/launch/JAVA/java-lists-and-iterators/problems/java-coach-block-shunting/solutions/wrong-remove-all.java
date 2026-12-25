import java.io.*;
import java.util.*;

public class Main {
    static void shunt(List<Integer> train, char kind, int l, int r) {
        List<Integer> view = train.subList(l - 1, r);
        List<Integer> block = new ArrayList<>(view);
        train.removeAll(block);
        if (kind == 'F') train.addAll(0, block);
        else if (kind == 'B') train.addAll(block);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        List<Integer> train = new ArrayList<>();
        for (int i = 0; i < n; i++) train.add(in.nextInt());
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            char kind = in.next().charAt(0);
            int l = in.nextInt(), r = in.nextInt();
            shunt(train, kind, l, r);
            out.append(train.size());
            if (!train.isEmpty()) out.append(' ').append(train.get(0)).append(' ').append(train.get(train.size() - 1));
            out.append('\n');
        }
        if (train.isEmpty()) out.append("EMPTY");
        for (int i = 0; i < train.size(); i++) out.append(i > 0 ? " " : "").append(train.get(i));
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
