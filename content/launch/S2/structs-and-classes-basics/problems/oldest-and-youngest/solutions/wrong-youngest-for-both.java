import java.io.*;
import java.util.*;

public class Main {
    static class Person {
        String name;
        int age;

        Person(String name, int age) {
            this.name = name;
            this.age = age;
        }
    }

    static int[] oldestAndYoungest(Person[] people) {
        int old = 0;
        int young = 0;
        for (int i = 1; i < people.length; i++) {
            if (people[i].age > people[old].age) old = i;
            if (people[i].age < people[young].age) young = i;
        }
        // Wrong: a copy-paste slip returns the youngest index in both slots,
        // so the first line prints the youngest person too.
        return new int[]{young, young};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        Person[] people = new Person[n];
        for (int i = 0; i < n; i++) people[i] = new Person(in.next(), in.nextInt());
        int[] r = oldestAndYoungest(people);
        System.out.println(people[r[0]].name);
        System.out.println(people[r[1]].name);
    }
}

// Reads words and numbers fast. You only call in.next(), in.nextInt() or in.nextLong().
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
