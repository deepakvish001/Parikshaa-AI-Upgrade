import java.io.*;
import java.util.*;

public class Main {
    static class FileDesk {
        private final int d, c;
        private final LinkedHashSet<Integer> desk = new LinkedHashSet<>();
        private final LinkedHashSet<Integer> cupboard = new LinkedHashSet<>();

        FileDesk(int d, int c) {
            this.d = d;
            this.c = c;
        }

        private static int takeOldest(LinkedHashSet<Integer> set) {
            Iterator<Integer> it = set.iterator();
            int old = it.next();
            it.remove();
            return old;
        }

        int openFile(int patient) {
            int where = 0;
            if (desk.remove(patient)) where = 1;
            else if (cupboard.remove(patient)) where = 2;
            desk.add(patient);  // viz: put
            if (desk.size() > d) {
                cupboard.add(takeOldest(desk));  // viz: down
                if (cupboard.size() > c) takeOldest(cupboard);
            }
            return where;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int d = in.nextInt(), c = in.nextInt(), q = in.nextInt();
        FileDesk files = new FileDesk(d, c);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            out.append(files.openFile(in.nextInt())).append(i + 1 < q ? " " : "\n");
        }
        System.out.print(out);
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
