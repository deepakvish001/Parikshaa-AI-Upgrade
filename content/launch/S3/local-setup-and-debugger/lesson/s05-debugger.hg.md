Debugger aapka program chalata hai aur jahan aap kaho wahan rok deta hai. C++ ke liye `-g` (line numbers rakho) aur `-O0` (optimisation nahi) ke saath compile karo; warna debugger values ki jagah "optimized out" dikhata hai aur lines ke beech koodta hai. Java ko kuch extra nahi chahiye.

| Chaal | Kya karti hai | VS Code | IntelliJ |
|---|---|---|---|
| Breakpoint | ye line aate hi ruko | F9, ya line number ke baayein click | Ctrl+F8, ya gutter par click |
| Step over | ye line chalao, agli par ruko | F10 | F8 |
| Step into | is line par bulaye function ke andar jao | F11 | F7 |
| Step out | ye function khatam karo, uske caller me ruko | Shift+F11 | Shift+F8 |
| Continue | agle breakpoint tak chalte raho | F5 | F9 |

Ye Windows aur Linux ki default keys hain; Run menu aapke setup ki keys dikhata hai.

Baaki kaam 3 panels karte hain. **Variables** is stop par local variables dikhata hai. **Watch** aapke type kiye expressions rakhta hai, jaise `a[i]`, aur har stop par unhe dobara nikaalta hai. **Call stack** chal rahe functions ki list hai, sabse naya upar. **Conditional breakpoint** (breakpoint par right-click) tabhi rukta hai jab koi expression true ho, jaise `i == 9999`: galat jaane wale 1 loop round tak pahunchne ka tez tareeka.

VS Code me C/C++ extension gdb chalata hai, ya macOS par lldb. `.cpp` file me F5 dabao aur g++ build task chuno; phir dekh lo ki `tasks.json` `-g` aur `-O0` deta hai.

gdb terminal me bhi chalta hai. Dry run wale program par ek asli session:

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

`next` step over karta hai, `step` step into, `finish` step out, `continue` aage chalata hai, `display best` har stop par `best` chhapta hai, aur `run < in.txt` file deta hai. macOS ka lldb `b max.cpp:8`, `p best`, `n`, `s` use karta hai.
