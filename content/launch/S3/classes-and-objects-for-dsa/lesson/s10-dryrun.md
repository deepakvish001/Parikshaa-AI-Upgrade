This is the bug from the start of the chapter, watched step by step. The program makes a point a = (1, 2), a **copy** c and an **alias** r, then changes c and r and prints what a looks like each time.

The 2 languages spell it differently, and that difference is the whole lesson:

| | C++ | Java |
|---|---|---|
| A copy | `Point c = a;` | `Point c = new Point(a.x, a.y);` |
| An alias (2nd name, same object) | `Point& r = a;` | `Point r = a;` |

Read the Java row again. In Java, the line that looks like a copy, `Point r = a;`, is the alias. Java never copies an object unless you build a new one.

Changing c leaves a alone, because c has its own x and y. Changing r changes a, because r and a are 2 names for 1 object. The last line shows a = (99, 2) and c = (50, 2).

Try it in your head: if the program then did `c = a;` in C++ and set `c.y = 7`, what would `a.y` be? Still 2. In Java, `c = a; c.y = 7;` would make `a.y` equal 7.
