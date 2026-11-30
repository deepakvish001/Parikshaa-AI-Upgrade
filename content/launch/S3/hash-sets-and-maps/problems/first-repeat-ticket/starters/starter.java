import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. Tickets go up to 10^18: read them as long, digit by digit
    // (StreamTokenizer's double loses digits). A HashSet<Long> remembers what was scanned.
    static void solve(DataInputStream in, StringBuilder out) throws IOException {
        // TODO: read n and the n tickets; append the answer (a ticket or NONE) to out
    }

    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        StringBuilder out = new StringBuilder();
        solve(in, out);
        System.out.print(out);
    }
}
