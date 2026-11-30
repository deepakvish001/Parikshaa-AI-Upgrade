import java.io.*;
import java.util.*;

public class Main {
    // Wrong: take never checks for an empty shelf, so remove(size() - 1) is remove(-1) and throws
    // IndexOutOfBoundsException.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int s = Integer.parseInt(st.nextToken()), q = Integer.parseInt(st.nextToken());
        ArrayList<ArrayList<Long>> shelves = new ArrayList<>();
        for (int k = 0; k <= s; k++) shelves.add(new ArrayList<>());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            st = new StringTokenizer(br.readLine());
            String kind = st.nextToken();
            int i = Integer.parseInt(st.nextToken());
            ArrayList<Long> shelf = shelves.get(i);
            if (kind.equals("add")) {
                shelf.add(Long.parseLong(st.nextToken()));
            } else if (kind.equals("take")) {
                out.append(shelf.remove(shelf.size() - 1)).append('\n');
            } else {
                out.append(shelf.size()).append('\n');
            }
        }
        System.out.print(out);
    }
}
