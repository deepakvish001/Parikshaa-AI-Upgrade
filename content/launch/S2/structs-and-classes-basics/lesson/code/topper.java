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

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        Student[] cls = new Student[n];
        for (int i = 0; i < n; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            cls[i] = new Student(st.nextToken(), Integer.parseInt(st.nextToken()));
        }
        // The topper: keep the index of the best record. On a tie, the first one stays.
        int best = 0;
        for (int i = 1; i < n; i++)
            if (cls[i].marks > cls[best].marks) best = i;
        StringBuilder out = new StringBuilder();
        out.append("topper ").append(cls[best].name).append(' ').append(cls[best].marks).append('\n');
        // Everyone who passed (at least 40), in input order.
        for (int i = 0; i < n; i++)
            if (cls[i].marks >= 40) out.append(cls[i].name).append('\n');
        System.out.print(out);
    }
}
