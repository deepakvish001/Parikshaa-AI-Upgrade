import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());   // readLine takes the whole line
        for (int i = 1; i <= n; i++) {
            String line = br.readLine();                   // a full line, spaces included
            StringTokenizer st = new StringTokenizer(line);
            String first = st.nextToken(), last = st.nextToken();
            System.out.println(i + ": " + last + ", " + first);
        }
    }
}
