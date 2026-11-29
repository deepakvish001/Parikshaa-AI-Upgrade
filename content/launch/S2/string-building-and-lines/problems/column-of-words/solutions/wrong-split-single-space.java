import java.io.*;
import java.util.*;

public class Main {
    // Wrong: splits each line with split(" "), which cuts at EVERY space. Two spaces in a row,
    // or a space at the start, make empty "words", so extra spaces reach the output and the
    // words move to the wrong columns.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        List<StringBuilder> cols = new ArrayList<>();
        for (int k = 0; k < n; k++) {
            String line = br.readLine();
            String[] parts = line.split(" ");
            for (int j = 0; j < parts.length; j++) {
                if (j == cols.size()) cols.add(new StringBuilder(parts[j]));
                else cols.get(j).append(' ').append(parts[j]);
            }
        }
        StringBuilder out = new StringBuilder();
        for (StringBuilder c : cols) out.append(c).append('\n');
        System.out.print(out);
    }
}
