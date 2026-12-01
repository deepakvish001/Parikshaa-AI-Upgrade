import java.io.*;
import java.util.*;

public class Main {
    static class Student {
        int roll;
        String name;
        int marks;

        Student(int roll, String name, int marks) {
            this.roll = roll;
            this.name = name;
            this.marks = marks;
        }
    }

    // Return the index of the student with this roll number.
    // Return -1 if no student has this roll number.
    static int findRoll(Student[] cls, int roll) {
        // TODO: your code here
        return -1;
    }

    // Return the rank of cls[idx]: 1 + the number of students with strictly more marks.
    static int rankOf(Student[] cls, int idx) {
        // TODO: your code here
        return 1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        Student[] cls = new Student[n];
        for (int i = 0; i < n; i++) cls[i] = new Student(in.nextInt(), in.next(), in.nextInt());
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            int roll = in.nextInt();
            int at = findRoll(cls, roll);
            if (at == -1) out.append("NOT FOUND\n");
            else out.append(cls[at].name).append(' ').append(rankOf(cls, at)).append('\n');
        }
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
