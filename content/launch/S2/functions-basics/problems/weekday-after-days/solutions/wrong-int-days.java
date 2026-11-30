import java.io.*;
import java.util.*;

public class Main {
    static String dayName(int d) {
        if (d == 0) return "Monday";
        if (d == 1) return "Tuesday";
        if (d == 2) return "Wednesday";
        if (d == 3) return "Thursday";
        if (d == 4) return "Friday";
        if (d == 5) return "Saturday";
        return "Sunday";
    }

    // Wrong: reads k into an int. Integer.parseInt cannot read a k above 2147483647,
    // such as 10^18, so the program crashes with a NumberFormatException.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int d = Integer.parseInt(st.nextToken());
            int k = Integer.parseInt(st.nextToken());
            out.append(dayName((d + k % 7) % 7)).append('\n');
        }
        System.out.print(out);
    }
}
