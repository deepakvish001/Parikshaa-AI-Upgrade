import java.io.*;
import java.util.*;

// Make Shot sealed, finish the records and Diary.
interface Shot { long cost(); }
record Talk(int pages) implements Shot { public long cost() { return 0; } }
record Fight(int people, int minutes) implements Shot { public long cost() { return 0; } }
record Song(int minutes, boolean rain) implements Shot { public long cost() { return 0; } }
record Retake(Shot of) implements Shot { public long cost() { return 0; } }
class Diary {
    void add(Shot s) {}
    int size() { return 0; }
    Shot get(int number) { return null; }
    long total(String kind) { return 0; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        if (!Shot.class.isInterface() || !Shot.class.isSealed()) {
            System.out.println("Shot is not sealed");
            return;
        }
        In in = new In();
        int q = in.nextInt();
        Diary diary = new Diary();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String cmd = in.next();
            if (cmd.equals("total")) {
                out.append(diary.total(in.next())).append('\n');
                continue;
            }
            Shot shot = null;
            if (cmd.equals("talk")) {
                shot = new Talk(in.nextInt());
            } else if (cmd.equals("fight")) {
                int people = in.nextInt();
                shot = new Fight(people, in.nextInt());
            } else if (cmd.equals("song")) {
                int minutes = in.nextInt();
                shot = new Song(minutes, in.nextInt() == 1);
            } else {
                int j = in.nextInt();
                if (j <= diary.size() && !(diary.get(j) instanceof Retake)) shot = new Retake(diary.get(j));
            }
            if (shot == null) {
                out.append("no\n");
            } else {
                diary.add(shot);
                out.append(shot.cost()).append('\n');
            }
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
