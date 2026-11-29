import java.io.*;
import java.util.*;

public class Main {
    static StringBuilder line = new StringBuilder();

    // Wrong: says the step only before the call, so only the way down is printed.
    static void downAndBack(int n) {
        if (n == 0) return;
        if (line.length() > 0) line.append(' ');
        line.append(n);
        downAndBack(n - 1);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        downAndBack(n);
        System.out.println(line);
    }
}
