C++ me `v.size()` `size_t` lautata hai, ek **unsigned** type: isme negative values nahi hoti, aur 0 ke neeche ye top par wrap ho jaata hai. Khaali vector par `v.size() - 1` hamari 64-bit machine par -1 nahi, 18446744073709551615 hai. To khaali `v` par `for (int i = 0; i < v.size() - 1; i++)` end ke bahut paar chalta hai aur crash karta hai.

1 comparison me signed aur unsigned milana 2nd jaal hai. `int` pehle unsigned me badalta hai, to -1 bahut bada ho jaata hai:

```text
C++ (GCC 13, 64-bit; defined, but surprising):
v.size() - 1 on an empty vector: 18446744073709551615
-1 < v.size() on an empty vector: 0
-1 < w.size() with 3 elements: 0
```

`-Wall` warn karta hai: "comparison of integer expressions of different signedness". Ise error samjho.

Fix: size ko signed `int` me copy karo, `int n = (int) v.size();`, aur `i < n - 1` ki jagah `i + 1 < n` likho. Java me unsigned sizes nahi hote: `size()` aur `length` `int` hain, to wahan `n - 1` -1 hi hai.
