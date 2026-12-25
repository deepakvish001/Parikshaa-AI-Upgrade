import java.io.*;
import java.util.*;

public class Main {
    static List<String> board(String[] beds) {
        // TODO: a list that is the same data as the array
        return new ArrayList<>();
    }

    static List<String> notice(String[] beds) {
        // TODO: a list of the names as they are now, which cannot change
        return new ArrayList<>();
    }

    static List<String> draft(String[] beds) {
        // TODO: a copy that allows set and add
        return new ArrayList<>();
    }

    static String change(List<String> list, int index, String name) {
        try {
            if (index < 0) list.add(name);
            else list.set(index, name);
            return "ok";
        } catch (UnsupportedOperationException e) {
            return "refused";
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        String[] beds = new String[n];
        for (int i = 0; i < n; i++) beds[i] = in.next();
        List<String> board = board(beds);
        List<String> notice = notice(beds);
        List<String> draft = draft(beds);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("S")) {
                out.append(String.join(" ", beds)).append('\n');
                out.append(String.join(" ", board)).append('\n');
                out.append(String.join(" ", notice)).append('\n');
                out.append(String.join(" ", draft)).append('\n');
            } else if (op.equals("X") || op.equals("Y") || op.equals("Z")) {
                List<String> who = op.equals("X") ? board : op.equals("Y") ? notice : draft;
                out.append(change(who, -1, in.next())).append('\n');
            } else {
                int i = in.nextInt() - 1;
                String name = in.next();
                if (op.equals("W")) beds[i] = name;
                else {
                    List<String> who = op.equals("B") ? board : op.equals("N") ? notice : draft;
                    out.append(change(who, i, name)).append('\n');
                }
            }
        }
        System.out.print(out.length() == 0 ? "\n" : out.toString());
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
