import java.io.*;
import java.util.*;

public class Main {
    // Wrong: pads the hours to 2 digits too, so 65 prints "01:05" instead of "1:05".
    static void printTime(int m, StringBuilder out) {
        out.append(String.format("%02d:%02d", m / 60, m % 60)).append('\n');
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            printTime(Integer.parseInt(br.readLine().trim()), out);
        }
        System.out.print(out);
    }
}
