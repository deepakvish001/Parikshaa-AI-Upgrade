import java.io.*;
import java.util.*;

// Mistake: finds the '#' with s.indexOf('#'), which always searches from the start of the
// strip. From the 2nd word on it finds the 1st '#' again, which lies behind i, and
// s.substring(i, j) with j < i throws StringIndexOutOfBoundsException.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String s = br.readLine();
        List<String> words = new ArrayList<>();
        int i = 0;
        while (i < s.length()) {
            int j = s.indexOf('#');
            int length = Integer.parseInt(s.substring(i, j));
            words.add(s.substring(j + 1, j + 1 + length));
            i = j + 1 + length;
        }
        StringBuilder out = new StringBuilder();
        out.append(words.size()).append('\n');
        for (String w : words) out.append(w).append('\n');
        System.out.print(out);
    }
}
