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

    // The indexes of every student with marks >= p, in input order.
    // First count them to know the size of the array, then fill it.
    static int[] passIndexes(Student[] cls, int p) {
        int count = 0;
        for (int i = 0; i < cls.length; i++)
            if (cls[i].marks >= p) count++;
        int[] idx = new int[count];
        int k = 0;
        for (int i = 0; i < cls.length; i++) {
            int cur = cls[i].marks;
            if (cur >= p) {  // viz: check
                idx[k++] = i;  // viz: take
            }
        }
        return idx;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), p = in.nextInt();
        Student[] cls = new Student[n];
        for (int i = 0; i < n; i++) cls[i] = new Student(in.next(), in.nextInt());
        int[] idx = passIndexes(cls, p);
        StringBuilder out = new StringBuilder();
        for (int i : idx) out.append(cls[i].name).append('\n');
        if (idx.length == 0) out.append("NONE\n");
        out.append(idx.length).append('\n');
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
