import java.io.*;

public class Main {
    // Bug: one mutable Student object is reused for every line. best = cur copies only the reference,
    // so best and cur are the same object, and reading the next line overwrites the "best" too.
    static class Student {
        String name;
        int marks;
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        Student cur = new Student();
        Student best = null;
        int bestMarks = -1;
        for (int i = 0; i < n; i++) {
            in.nextToken();
            cur.name = in.sval;
            in.nextToken();
            cur.marks = (int) in.nval;
            if (cur.marks > bestMarks) {
                best = cur;
                bestMarks = cur.marks;
            }
        }
        System.out.println(best.name);
    }
}
