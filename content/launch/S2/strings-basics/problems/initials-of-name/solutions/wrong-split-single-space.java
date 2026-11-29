import java.io.*;
import java.util.*;

public class Main {
    // Wrong: split(" ") cuts at EVERY single space. Two spaces in a row (or a space at the
    // start) give an empty word "", and "".charAt(0) throws StringIndexOutOfBoundsException.
    static String initialsOf(String name) {
        String[] parts = name.split(" ");
        StringBuilder r = new StringBuilder();
        for (String w : parts) {
            if (r.length() > 0) r.append('.');
            r.append(Character.toUpperCase(w.charAt(0)));
        }
        return r.toString();
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) out.append(initialsOf(br.readLine())).append('\n');
        System.out.print(out);
    }
}
