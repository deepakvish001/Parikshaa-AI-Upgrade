import java.io.*;
import java.util.*;

public class Main {
    // Wrong: cuts the line at single spaces with indexOf and looks only at the piece before
    // each space. The piece after the last space is never looked at, so when the line does not
    // end with a space, its last word is never checked.
    static String longestWord(String line) {
        String best = "";
        int from = 0;
        int sp = line.indexOf(' ', from);
        while (sp != -1) {
            String piece = line.substring(from, sp);
            if (piece.length() > best.length()) best = piece;
            from = sp + 1;
            sp = line.indexOf(' ', from);
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line = br.readLine();
        String best = longestWord(line);
        System.out.println(best + " " + best.length());
    }
}
