```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello");
    }
}
```

- `public class Main {` opens a class called `Main`. In Java, all code lives inside a class. **On our judge the class must be named `Main`.**
- `public static void main(String[] args) {` is the starting point, like `int main()` in C++.
- `System.out.println("Hello");` prints `Hello` and then a newline. `System.out.print("Hello");` prints without the newline.
- The two `}` at the end close `main` and then the class. **Every `{` needs its own `}`.**

A file may have only one `public` class. The `In` helper at the bottom of our starters is a second class without `public`, so that is fine.
