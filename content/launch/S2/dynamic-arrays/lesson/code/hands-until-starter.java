import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        ArrayList<Integer> v = new ArrayList<>();
        // TODO: read numbers into v until -1 (do not add the -1).
        int best = 0;
        // TODO: find the largest value in v.
        System.out.println(best);
    }
}
