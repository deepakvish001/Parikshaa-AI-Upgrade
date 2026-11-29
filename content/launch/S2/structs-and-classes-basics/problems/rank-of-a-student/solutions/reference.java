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

    // Index of the student with this roll number, or -1 if there is none.
    static int findRoll(Student[] cls, int roll) {
        int at = -1;
        for (int i = 0; i < cls.length; i++) {
            if (cls[i].roll == roll) {
                at = i;  // viz: found
                break;
            }
        }
        return at;
    }

    // 1 + the number of students with strictly more marks. Equal marks share a rank.
    static int rankOf(Student[] cls, int idx) {
        int mine = cls[idx].marks;
        int more = 0;
        for (int j = 0; j < cls.length; j++) {
            if (cls[j].marks > mine) {
                more++;  // viz: more
            }
        }
        return more + 1;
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
            String line;
            if (at == -1) line = "NOT FOUND";
            else line = cls[at].name + " " + rankOf(cls, at);
            out.append(line).append('\n');  // viz: print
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
