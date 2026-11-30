import java.io.*;
import java.util.*;

public class Main {
    // 6 legal balls make an over; the part after the dot is the legal balls of the over being bowled.
    static String oversText(int legal) {
        return (legal / 6) + "." + (legal % 6);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringTokenizer balls = new StringTokenizer(in.nextLine(), " ");
        long runs = 0;
        int wickets = 0, legal = 0;
        while (balls.hasMoreTokens()) {
            String tok = balls.nextToken();
            if (wickets == 10) break;  // all out: the rest of the line does not count
            if (tok.equals("W")) {
                wickets++;
                legal++;
            } else if (tok.equals("wd")) {
                runs += 1;
            } else if (tok.charAt(0) == 'n') {
                runs += 1;                                         // the no-ball itself
                if (tok.length() == 3) runs += tok.charAt(2) - '0';  // runs scored off the no-ball
            } else {
                runs += tok.charAt(0) - '0';
                legal++;
            }
            String overs = oversText(legal);  // viz: ball
        }
        System.out.println(runs + "/" + wickets + " " + oversText(legal));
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
