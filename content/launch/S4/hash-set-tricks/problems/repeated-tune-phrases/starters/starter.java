import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), L = Integer.parseInt(st.nextToken());
        String s = br.readLine().trim();
        long answer = 0;
        // TODO: count the different phrases of L notes that start at 2 or more places in s
        System.out.println(answer);
    }
}
