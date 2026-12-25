import java.io.*;
import java.util.*;

class Classroom {
    static final int PERIODS = 8;
    private static int count = 0;
    private final int number;

    static {
        System.out.println("gate opens");
    }

    Classroom() {
        count++;
        number = count;
        System.out.println("room " + number + ": desks set");
        System.out.println("room " + number + ": waiting for teacher");
    }

    Classroom(String teacher) {
        number = count;
        System.out.println("room " + number + ": desks set");
        System.out.println("room " + number + ": " + teacher + " takes charge");
    }

    static void notice() {
        System.out.println("notice: " + count + " rooms open");
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        for (int i = 0; i < q; i++) {
            String cmd = in.next();
            if (cmd.equals("open")) {
                new Classroom();
            } else if (cmd.equals("teach")) {
                new Classroom(in.next());
            } else if (cmd.equals("notice")) {
                Classroom.notice();
            } else {
                System.out.println("periods " + Classroom.PERIODS);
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
