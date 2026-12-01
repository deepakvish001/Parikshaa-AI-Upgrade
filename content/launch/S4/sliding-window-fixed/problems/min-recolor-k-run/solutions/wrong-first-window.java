import java.io.*;
import java.util.*;

// Mistake: counts the white planks of the first k planks only, as if the banner had to start at
// plank 1. A later window with fewer white planks is never looked at.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), k = Integer.parseInt(st.nextToken());
        String s = br.readLine().trim();
        int w = 0;
        for (int i = 0; i < k; i++)
            if (s.charAt(i) == 'W') w++;
        System.out.println(w);
    }
}
