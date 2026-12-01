import java.io.*;
import java.util.*;

public class Main {
    // Bug: on a tie it keeps the candidate whose name appeared FIRST in the slips, not the
    // smallest name. In the second sample mohan is seen before asha, so it prints "mohan 3".
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        HashMap<String, Integer> count = new HashMap<>();
        ArrayList<String> order = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            String name = br.readLine().trim();
            if (!count.containsKey(name)) order.add(name);
            count.merge(name, 1, Integer::sum);
        }
        String best = null;
        int bestC = 0;
        for (String name : order)
            if (count.get(name) > bestC) {
                best = name;
                bestC = count.get(name);
            }
        System.out.print(best + " " + bestC + "\n");
    }
}
