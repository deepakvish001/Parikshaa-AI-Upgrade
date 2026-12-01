import java.io.*;
import java.util.*;

public class Main {
    // Wrong: split(" ") cuts at every single space, so two spaces in a row (or spaces at the start)
    // make empty pieces "", and length counts them as words.
    static int countWords(String line) {
        return line.split(" ").length;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line = br.readLine();
        System.out.println(countWords(line));
    }
}
