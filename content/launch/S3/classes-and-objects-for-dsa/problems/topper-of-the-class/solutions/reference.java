import java.io.*;

public class Main {
    // One line of the register. A record fits: the name and the marks never change after reading.
    // beats() is strict, so on a tie the earlier student stays the topper.
    record Student(String name, int marks) {
        boolean beats(Student other) { return marks > other.marks; }
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        in.nextToken();
        String firstName = in.sval;
        in.nextToken();
        Student best = new Student(firstName, (int) in.nval);   // viz: first
        for (int i = 1; i < n; i++) {
            in.nextToken();
            String name = in.sval;
            in.nextToken();
            int marks = (int) in.nval;
            Student s = new Student(name, marks);               // viz: read
            if (s.beats(best)) {
                best = s;                                       // viz: take
            }
        }
        // best = s copies only the reference. That is safe here: every student is a new, unchangeable record.
        StringBuilder out = new StringBuilder();
        out.append(best.name()).append('\n');                   // viz: answer
        System.out.print(out);
    }
}
