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

    // Wrong: at starts at 0 instead of -1, so a roll number that is not in the list
    // returns index 0 and prints the first student instead of NOT FOUND.
    static int findRoll(Student[] cls, int roll) {
        int at = 0;
        for (int i = 0; i < cls.length; i++) {
            if (cls[i].roll == roll) {
                at = i;
                break;
            }
        }
        return at;
    }

    static int rankOf(Student[] cls, int idx) {
        int more = 0;
        for (Student s : cls) if (s.marks > cls[idx].marks) more++;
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
            int at = findRoll(cls, in.nextInt());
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
