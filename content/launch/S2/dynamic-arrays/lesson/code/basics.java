import java.util.*;

public class Main {
    public static void main(String[] args) {
        ArrayList<Integer> v = new ArrayList<>();   // empty: size 0
        v.add(40);                                   // add at the end
        v.add(15);
        v.add(72);
        System.out.println("size " + v.size());
        System.out.println("v[1] = " + v.get(1) + ", last = " + v.get(v.size() - 1));
        v.set(1, 16);                                // change by index
        v.remove(v.size() - 1);                      // remove the last one (by index)
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < v.size(); i++) sb.append(i > 0 ? " " : "").append(v.get(i));
        System.out.println(sb);
    }
}
