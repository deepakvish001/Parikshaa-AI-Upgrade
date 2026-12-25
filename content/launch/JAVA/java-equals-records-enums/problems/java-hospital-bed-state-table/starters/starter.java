import java.io.*;
import java.util.*;

// Write the enum BedState and the class Ward here.
enum BedState {
    FREE, BOOKED, OCCUPIED, CLEANING;
    int rate() { return 0; }
    BedState next(char e) { return this; }
}
class Ward {
    Ward(int n) {}
    void event(int bed, char e) {}
    void pass(int bed, int hours) {}
    String show(int bed) { return ""; }
    String summary() { return ""; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        Ward ward = new Ward(n);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("t")) {
                out.append(ward.summary()).append('\n');
                continue;
            }
            int bed = in.nextInt();
            if (op.equals("e")) ward.event(bed, in.next().charAt(0));
            else if (op.equals("h")) ward.pass(bed, in.nextInt());
            else out.append(ward.show(bed)).append('\n');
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
