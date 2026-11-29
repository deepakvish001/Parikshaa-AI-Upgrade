import java.io.*;
import java.util.*;

public class Main {
    static class Student {
        String name;
        int house;
        int points;

        Student(String name, int house, int points) {
            this.name = name;
            this.house = house;
            this.points = points;
        }
    }

    // best[k] = index of the top student of house k so far, or -1 while house k has nobody.
    // Strict > keeps the first student on a tie.
    static int[] topPerHouse(Student[] cls, int h) {
        int[] best = new int[h + 1];
        Arrays.fill(best, -1);
        for (int i = 0; i < cls.length; i++) {
            int house = cls[i].house;
            int pts = cls[i].points;
            if (best[house] == -1 || pts > cls[best[house]].points) {  // viz: check
                best[house] = i;
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int h = in.nextInt();
        Student[] cls = new Student[n];
        for (int i = 0; i < n; i++) cls[i] = new Student(in.next(), in.nextInt(), in.nextInt());
        int[] best = topPerHouse(cls, h);
        StringBuilder out = new StringBuilder();
        for (int k = 1; k <= h; k++) {
            int b = best[k];
            String line;
            if (b == -1) {
                line = "NONE";
            } else {
                line = cls[b].name + " " + cls[b].points;
            }
            out.append(line).append('\n');  // viz: print
        }
        System.out.print(out);
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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
