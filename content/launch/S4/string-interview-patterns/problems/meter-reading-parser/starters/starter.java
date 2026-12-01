import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < n; t++) {
            String line = br.readLine();   // the whole slip line, spaces included
            long ans = 0;
            // TODO: skip the leading spaces, read an optional sign and the digits, clamp to 32 bits
            out.append(ans).append('\n');
        }
        System.out.print(out);
    }
}
