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

    // Return an array with the index of every student whose marks are at least p, in input order.
    // Tip: count them first, so you know how big the array must be.
    static int[] passIndexes(Student[] cls, int p) {
        // TODO: your code here
        return new int[0];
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
