import java.io.*;
import java.util.*;

public class Main {
    // Wrong: "even means the remainder is not 1". In Java -7 % 2 is -1, which is not 1,
    // so negative odd floors are called EVEN.
    static boolean isEven(long n) {
        return n % 2 != 1;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            long n = Long.parseLong(br.readLine().trim());
            out.append(isEven(n) ? "EVEN" : "ODD").append('\n');
        }
        System.out.print(out);
    }
}
