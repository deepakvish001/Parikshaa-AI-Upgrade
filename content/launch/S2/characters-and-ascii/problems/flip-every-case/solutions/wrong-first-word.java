import java.io.*;
import java.util.*;

public class Main {
    static char flipLetter(char c) {
        if (c >= 'a' && c <= 'z') return (char) (c - 'a' + 'A');
        if (c >= 'A' && c <= 'Z') return (char) (c - 'A' + 'a');
        return c;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        // Wrong: reads one word, not the whole line, so everything after the first space is lost.
        String s = new StringTokenizer(br.readLine()).nextToken();
        StringBuilder res = new StringBuilder();
        for (int i = 0; i < s.length(); i++) res.append(flipLetter(s.charAt(i)));
        System.out.println(res);
    }
}
