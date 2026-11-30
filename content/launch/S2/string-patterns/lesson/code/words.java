import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());   // splits on any run of spaces
        String longest = "";
        int count = 0;
        while (st.hasMoreTokens()) {
            String w = st.nextToken();
            count++;
            if (w.length() > longest.length()) longest = w;     // strict >: the first longest stays
        }
        System.out.println("words " + count);
        System.out.println("longest " + longest);
    }
}
