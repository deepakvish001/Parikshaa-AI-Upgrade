import java.io.*;
import java.util.*;

public class Main {
    // Wrong: writes the A band as 90..99, so a perfect 100 matches no band
    // and falls through to the last return, F.
    static char gradeOf(int marks) {
        if (marks >= 90 && marks <= 99) return 'A';
        if (marks >= 75 && marks <= 89) return 'B';
        if (marks >= 60 && marks <= 74) return 'C';
        if (marks >= 40 && marks <= 59) return 'D';
        return 'F';
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            int marks = Integer.parseInt(br.readLine().trim());
            out.append(gradeOf(marks)).append('\n');
        }
        System.out.print(out);
    }
}
