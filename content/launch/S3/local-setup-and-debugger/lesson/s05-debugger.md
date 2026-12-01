A debugger runs your program and stops it where you ask. For C++, compile with `-g` (keep line numbers) and `-O0` (no optimisation); otherwise the debugger shows "optimized out" instead of values and jumps between lines. Java needs nothing extra.

| Move | What it does | VS Code | IntelliJ |
|---|---|---|---|
| Breakpoint | stop when this line is reached | F9, or click left of the line number | Ctrl+F8, or click the gutter |
| Step over | run this line, stop at the next one | F10 | F8 |
| Step into | go inside the function called on this line | F11 | F7 |
| Step out | finish this function, stop in its caller | Shift+F11 | Shift+F8 |
| Continue | run on to the next breakpoint | F5 | F9 |

These are the default Windows and Linux keys; the Run menu shows the keys of your setup.

3 panels do the rest. **Variables** shows the local variables at this stop. **Watch** holds expressions you type, such as `a[i]`, computed again at every stop. **Call stack** lists the running functions, newest on top. A **conditional breakpoint** (right-click the breakpoint) stops only when an expression is true, such as `i == 9999`: the fast way to reach the 1 loop round that goes wrong.

In VS Code, the C/C++ extension drives gdb, or lldb on macOS. Press F5 in the `.cpp` file and pick the g++ build task; then check that `tasks.json` passes `-g` and `-O0`.

gdb also works in the terminal. A real session on the dry run's program:

```text
$ g++ -g -O0 max.cpp -o max
$ gdb ./max
(gdb) break 8
(gdb) run
Breakpoint 1, maxOf (a=std::vector of length 3, capacity 3 = {...}) at max.cpp:8
8	        if (a[i] > best) best = a[i];
(gdb) print a[i]
$1 = -4
(gdb) print best
$2 = 0
(gdb) bt
#0  maxOf (a=std::vector of length 3, capacity 3 = {...}) at max.cpp:8
#1  0x0000555555555375 in main () at max.cpp:15
```

`next` steps over, `step` steps into, `finish` steps out, `continue` goes on, `display best` prints `best` at every stop, and `run < in.txt` feeds a file. lldb on macOS uses `b max.cpp:8`, `p best`, `n`, `s`.
