Koi bhi editor chalega, kyunki compile to terminal me hamesha ho sakta hai. 2 achhe free vikalp:

| | VS Code | IntelliJ IDEA |
|---|---|---|
| Kya jodna hai | Microsoft ka "C/C++" extension; Java ke liye "Extension Pack for Java" | kuch nahi: Java aur uska debugger andar hi hain |
| Terminal | View → Terminal | View → Tool Windows → Terminal |
| Debugger shuru karna | F5, jab wo aapke liye `launch.json` bana de | `main` ke paas hara arrow → Debug |

Har problem ke liye 1 folder rakho: `a.cpp` ya `Main.java`, sample input wali `in.txt`, aur sample output wali `expected.txt`.

**Editor ke andar `in.txt` dena.** IntelliJ me run configuration kholo, Modify options → "Redirect input from" chuno aur `in.txt` lo. VS Code me Java ke debugger me aisa box nahi hai: `launch.json` me `"console": "integratedTerminal"` set karo aur input terminal me paste karo. C++ ke liye ye guard har editor me chalta hai:

```cpp
int main() {
#ifdef LOCAL
    if (!freopen("in.txt", "r", stdin)) return 1;
#endif
    // ... the rest of main
}
```

Apni machine par `-DLOCAL` ke saath compile karo aur program `in.txt` padhta hai. Judge `LOCAL` define nahi karta, to wahan ye lines gayab ho jaati hain aur program hamesha ki tarah stdin padhta hai.
