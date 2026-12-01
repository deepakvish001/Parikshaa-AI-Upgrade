import java.io.*;
import java.util.*;

public class Main {
    // Bug: nextInt() reads the digits of n and stops before the line break. The first nextLine()
    // returns the empty rest of line 1, so the first "name" is "" and the last real name is lost.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        PrintWriter out = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        int n = sc.nextInt();
        TreeMap<String, ArrayList<String>> groups = new TreeMap<>();
        for (int i = 0; i < n; i++) {
            String name = sc.nextLine();
            String surname = name.substring(name.lastIndexOf(' ') + 1);
            groups.computeIfAbsent(surname, k -> new ArrayList<>()).add(name);
        }
        for (Map.Entry<String, ArrayList<String>> e : groups.entrySet()) {
            out.println(e.getKey() + " " + e.getValue().size());
            for (String s : e.getValue()) out.println(s);
        }
        out.flush();
    }
}
