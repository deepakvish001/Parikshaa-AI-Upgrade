Terminal chalane ka sabse imaandaar tareeka hai, kyunki ye wahi karta hai jo judge karta hai. Apni file ke folder me:

```bash
g++ -std=c++17 -O2 -Wall -Wextra a.cpp -o a
./a < in.txt
```

```bash
javac Main.java
java Main < in.txt
```

| Hissa | Matlab |
|---|---|
| `< in.txt` | stdin keyboard se nahi, file se aata hai |
| `> out.txt` | stdout screen par nahi, file me jaata hai (purani `out.txt` overwrite hoti hai) |
| `diff out.txt expected.txt` | 2 files barabar hon to kuch nahi chhapta, warna alag lines dikhata hai |
| `time ./a < big.txt` | run me kitna time laga |

Poori jaanch 1 line me:

```bash
./a < in.txt > out.txt && diff out.txt expected.txt && echo OK
```

`< in.txt` ke bina program aapke type karne ka intezaar karta hai. Type kiya input Linux aur macOS par Ctrl+D se, ya Windows par Ctrl+Z aur phir Enter se khatam karo.

> **Note:** Windows par PowerShell `<` nahi leta. WSL ya MSYS2 ka terminal use karo, ya `cmd`, jahan `fc out.txt expected.txt` `diff` ka kaam karta hai.

Neeche wale program par try karo, ye 2 lines `in.txt` me save karke:

```text
5
3 -8 12 0 7
```
