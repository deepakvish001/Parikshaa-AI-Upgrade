import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = Integer.parseInt(in.nextLine().trim());
        for (int k = 0; k < m; k++) {
            String line = in.nextLine();   // 1 whole line of the speech
            // TODO: find the words (runs of letters) in line and count them without case
        }
        // TODO: print the most said word (the smallest on a tie) and its count, then the number of different words
    }
}

// Reads input fast. Here you only call in.nextLine(), which returns one whole line.
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));

    String nextLine() throws IOException {
        String line = br.readLine();
        return line == null ? "" : line;
    }
}
