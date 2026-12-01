import java.io.*;
import java.util.*;

public class Main {
    static void solve(String s, StringBuilder out) {
        // TODO: s is the encoded strip, made of <length>#<word> pieces. Append the number of
        // words, then the words, 1 per line.
    }

    public static void main(String[] args) throws IOException {
        // The strip is 1 line: read it whole with readLine, not token by token.
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String s = br.readLine();
        StringBuilder out = new StringBuilder();
        solve(s, out);
        System.out.print(out);
    }
}
