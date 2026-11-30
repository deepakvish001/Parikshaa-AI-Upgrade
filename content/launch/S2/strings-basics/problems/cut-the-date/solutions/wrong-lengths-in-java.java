import java.io.*;
import java.util.*;

public class Main {
    // Wrong: writes the C++ habit substring(start, LENGTH). In Java the second number is the
    // END index, so substring(3, 2) has its end before its start and Java throws
    // StringIndexOutOfBoundsException.
    static String reformatDate(String s) {
        String day = s.substring(0, 2);
        String month = s.substring(3, 2);
        String year = s.substring(6, 4);
        return year + "/" + month + "/" + day;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            out.append(reformatDate(br.readLine().trim())).append('\n');
        }
        System.out.print(out);
    }
}
