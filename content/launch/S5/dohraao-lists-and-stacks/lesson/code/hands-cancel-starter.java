import java.io.*;

public class Main {
    // A lower-case letter and the same letter in upper case cancel when they touch,
    // like 'b' and 'B'. Remove pairs until no pair touches. Use a StringBuilder as
    // the stack: its last char is the top.
    static String cancel(String s) {
        StringBuilder st = new StringBuilder();
        // TODO: push each char, or pop the top when the two cancel
        return s;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        String s = in.readLine().trim();
        String r = cancel(s);
        System.out.println(r.isEmpty() ? "empty" : r);
    }
}
