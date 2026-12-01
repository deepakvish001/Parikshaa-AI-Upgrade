import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        // Split roll numbers into two lists by house: 'R' (red) and 'B' (blue).
        ArrayList<Integer> red = new ArrayList<>(), blue = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int roll = Integer.parseInt(st.nextToken());
            char house = st.nextToken().charAt(0);
            if (house == 'R') red.add(roll);
            else blue.add(roll);
        }
        StringBuilder sb = new StringBuilder("red " + red.size() + ":");
        for (int r : red) sb.append(' ').append(r);
        sb.append("\nblue ").append(blue.size()).append(":");
        for (int b : blue) sb.append(' ').append(b);
        System.out.println(sb);
    }
}
