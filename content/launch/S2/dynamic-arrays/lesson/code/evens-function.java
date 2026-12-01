import java.util.*;

public class Main {
    // Takes a list, returns a NEW list with only the even values.
    static ArrayList<Integer> evensOnly(ArrayList<Integer> v) {
        ArrayList<Integer> out = new ArrayList<>();
        for (int x : v)
            if (x % 2 == 0) out.add(x);
        return out;
    }

    // Changes the caller's list: doubles every value.
    static void doubleAll(ArrayList<Integer> v) {
        for (int i = 0; i < v.size(); i++) v.set(i, v.get(i) * 2);
    }

    public static void main(String[] args) {
        ArrayList<Integer> v = new ArrayList<>(List.of(3, 8, 5, 6, 10, 1));
        ArrayList<Integer> e = evensOnly(v);
        StringBuilder sb = new StringBuilder("evens:");
        for (int x : e) sb.append(' ').append(x);
        System.out.println(sb);
        doubleAll(e);
        sb = new StringBuilder("doubled:");
        for (int x : e) sb.append(' ').append(x);
        System.out.println(sb);
        System.out.println("original size " + v.size());
    }
}
