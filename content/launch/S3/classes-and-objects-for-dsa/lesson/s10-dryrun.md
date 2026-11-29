The bug from the start of the chapter, step by step. The program makes a = (1, 2), a **copy** c and an **alias** r, changes c and r, and prints a each time.

| | C++ | Java |
|---|---|---|
| A copy | `Point c = a;` | `Point c = new Point(a.x, a.y);` |
| An alias (same object) | `Point& r = a;` | `Point r = a;` |

Read the Java row again: the line that looks like a copy, `Point r = a;`, is the alias. Java never copies an object unless you build a new one.

Changing c leaves a alone, because c has its own fields. Changing r changes a, because they are 2 names for 1 object. The end: a = (99, 2), c = (50, 2).
