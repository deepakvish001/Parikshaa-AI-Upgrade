import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        PrintWriter out = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out), 1 << 16));
        // readLine() returns 1 whole line and eats its line break, so the next readLine() starts
        // on the first name. Never mix this with token reading on the same line.
        int n = Integer.parseInt(br.readLine().trim());
        TreeMap<String, ArrayList<String>> groups = new TreeMap<>(); // surname -> names, keys sorted
        for (int i = 0; i < n; i++) {
            String name = br.readLine();
            String surname = name.substring(name.lastIndexOf(' ') + 1);
            groups.computeIfAbsent(surname, k -> new ArrayList<>()).add(name); // viz: add
        }
        for (Map.Entry<String, ArrayList<String>> e : groups.entrySet()) {
            out.println(e.getKey() + " " + e.getValue().size());               // viz: head
            for (String s : e.getValue()) out.println(s);
        }
        out.flush();
    }
}
