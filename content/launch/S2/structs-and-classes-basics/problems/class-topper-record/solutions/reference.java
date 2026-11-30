import java.io.*;
import java.util.*;

public class Main {
    static class Student {
        String name;
        int marks;

        Student(String name, int marks) {
            this.name = name;
            this.marks = marks;
        }
    }

    // Keep the index of the best record. Strict > keeps the first one on a tie.
    static int topperIndex(Student[] cls) {
        int best = 0;
        for (int i = 1; i < cls.length; i++) {
            int cur = cls[i].marks;
            int bestMarks = cls[best].marks;
            if (cur > bestMarks) {  // viz: check
                best = i;  // viz: move
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        Student[] cls = new Student[n];
        for (int i = 0; i < n; i++) cls[i] = new Student(in.next(), in.nextInt());
        int b = topperIndex(cls);
        StringBuilder out = new StringBuilder();
        out.append(cls[b].name).append(' ').append(cls[b].marks).append('\n');  // viz: print
        System.out.print(out);
    }
}

// Reads words and numbers fast. You only call in.next(), in.nextInt() or in.nextLong().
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
