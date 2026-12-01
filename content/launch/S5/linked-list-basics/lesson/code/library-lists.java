import java.util.*;

public class Main {
    static void show(String name, List<Integer> xs) {
        StringBuilder sb = new StringBuilder(name + ":");
        for (int x : xs) sb.append(" ").append(x);
        System.out.println(sb);
    }

    public static void main(String[] args) {
        // java.util.LinkedList: a doubly linked list.
        LinkedList<Integer> a = new LinkedList<>(List.of(10, 20, 30));
        a.addFirst(5);
        a.addLast(40);
        a.add(2, 15);                              // walks to index 2: O(k)
        show("a", a);
        a.remove(Integer.valueOf(20));             // by value (the first 20)
        show("a without 20", a);
        System.out.println("a has " + a.size() + " values");

        // Java has no singly linked list class; LinkedList does both jobs.
        LinkedList<Integer> f = new LinkedList<>(List.of(1, 2, 3));
        f.addFirst(0);
        f.add(1, 9);                               // at index 1, after the first node
        show("f", f);
        f.remove(1);                               // an int: removes INDEX 1
        show("f after erase", f);
        f.remove(Integer.valueOf(1));              // an Integer: removes VALUE 1
        show("f without 1", f);
    }
}
