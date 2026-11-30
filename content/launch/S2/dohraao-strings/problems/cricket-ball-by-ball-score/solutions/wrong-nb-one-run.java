import java.io.*;
import java.util.*;

public class Main {
    // Wrong: treats every token that starts with "nb" as 1 run, so the 4 hit off "nb4" is lost.
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringTokenizer balls = new StringTokenizer(in.nextLine(), " ");
        long runs = 0;
        int wickets = 0, legal = 0;
        while (balls.hasMoreTokens()) {
            String tok = balls.nextToken();
            if (wickets == 10) break;
            if (tok.equals("W")) {
                wickets++;
                legal++;
            } else if (tok.equals("wd") || tok.startsWith("nb")) {
                runs += 1;
            } else {
                runs += tok.charAt(0) - '0';
                legal++;
            }
        }
        System.out.println(runs + "/" + wickets + " " + (legal / 6) + "." + (legal % 6));
    }
}

// Reads input fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong()
// for words and numbers, or in.nextLine() for one whole line.
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    String nextLine() throws IOException {
        st = null;
        return br.readLine();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
