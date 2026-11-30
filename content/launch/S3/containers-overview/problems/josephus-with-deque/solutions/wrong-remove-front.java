import java.io.*;
import java.util.*;

public class Main {
    // Bug (speed): keeps the circle in an ArrayList and moves the front child to the back with
    // remove(0) + add(child). remove(0) shifts every other child 1 slot left: O(n) each time.
    // There are about n * k counts, so this is about n^2 * k / 2 = 5 * 10^10 moves for n = 10^5, k = 10.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        int k = Integer.parseInt(st.nextToken());
        ArrayList<Integer> circle = new ArrayList<>();
        for (int i = 1; i <= n; i++) circle.add(i);
        StringBuilder out = new StringBuilder();
        while (!circle.isEmpty()) {
            for (int c = 1; c < k; c++) circle.add(circle.remove(0));
            out.append(circle.remove(0)).append(circle.isEmpty() ? '\n' : ' ');
        }
        System.out.print(out);
    }
}
