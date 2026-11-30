import java.io.*;
import java.util.*;

public class Main {
    // Wrong: counts pieces with split. split takes a regular expression, so "." or "*" means
    // something else, and split drops empty pieces at the end, so a c at the end of the text
    // is not counted.
    static int countChar(String text, char c) {
        return text.split(String.valueOf(c)).length - 1;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String text = br.readLine();
        char c = br.readLine().trim().charAt(0);
        System.out.println(countChar(text, c));
    }
}
