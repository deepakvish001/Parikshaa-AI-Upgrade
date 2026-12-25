import java.io.*;
import java.util.*;

class BadRollException extends NumberFormatException {
}

class LateFormException extends IllegalArgumentException {
}

class TornPageException extends IndexOutOfBoundsException {
}

class LockedShelfException extends FileNotFoundException {
}

class HolidayException extends IOException {
}

class Office {
    int run(int code, int value) throws IOException {
        switch (code) {
            case 0: return value;
            case 1: throw new NumberFormatException();
            case 2: throw new BadRollException();
            case 3: throw new IllegalArgumentException();
            case 4: throw new LateFormException();
            case 5: throw new ArrayIndexOutOfBoundsException();
            case 6: throw new StringIndexOutOfBoundsException();
            case 7: throw new TornPageException();
            case 8: throw new FileNotFoundException();
            case 9: throw new LockedShelfException();
            case 10: throw new IOException();
            case 11: throw new HolidayException();
            case 12: throw new ArithmeticException();
            default: throw new NullPointerException();
        }
    }
}

public class Main {
    static String serve(Office office, int code, int value) {
        try {
            return "done " + office.run(code, value);
        } catch (Exception e) {
            switch (e.getClass().getSimpleName()) {
                case "NumberFormatException": return "bad number";
                case "IllegalArgumentException": return "bad form";
                case "ArrayIndexOutOfBoundsException": return "no such seat";
                case "StringIndexOutOfBoundsException":
                case "IndexOutOfBoundsException": return "no such page";
                case "FileNotFoundException": return "file missing";
                case "IOException": return "office shut";
                default: return "other fault";
            }
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Office office = new Office();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            int code = in.nextInt();
            int value = in.nextInt();
            out.append(serve(office, code, value)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
