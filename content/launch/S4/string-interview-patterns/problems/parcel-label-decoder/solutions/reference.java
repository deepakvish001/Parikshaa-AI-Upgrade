import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        // The strip is 1 line: read it whole with readLine.
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String s = br.readLine();
        int n = s.length();
        List<String> words = new ArrayList<>();
        int i = 0;
        while (i < n) {
            // The length is the digits from i up to the first '#'. The length itself has no '#',
            // so this '#' is the separator, even if the word after it holds '#' too.
            int j = i;
            while (s.charAt(j) != '#') j++;
            int length = Integer.parseInt(s.substring(i, j));  // viz: length
            // Take exactly `length` characters after the '#', whatever they are.
            words.add(s.substring(j + 1, j + 1 + length));  // viz: word
            i = j + 1 + length;
        }
        StringBuilder out = new StringBuilder();
        out.append(words.size()).append('\n');
        for (String w : words) out.append(w).append('\n');
        System.out.print(out);
    }
}
