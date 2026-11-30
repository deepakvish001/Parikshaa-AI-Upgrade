Har udaharan 1 I/O galti wale version se shuru hota hai. Theek kiye programs neeche hain, isi order me.

**Hal kiya udaharan 1: running totals.** n numbers me se har ek ke baad total chhapo. 1st koshish ne `cout << total << endl;` aur `System.out.println(total);` use kiya. Numbers sahi hain, par n = 10^5 ke liye ye 100000 `write` calls hain, jaisa "Dheema I/O kyun" ki ginti ne dikhaya. Fix 1 line badalta hai: C++ me `'\n'`, Java me `PrintWriter` par `out.println`, aur aakhir me `out.flush()`.

**Hal kiya udaharan 2: har line ke words.** n padho, phir n lines, aur har ek ke words ki ginti chhapo. C++ me 1st koshish:

```cpp
int n;
cin >> n;
for (int i = 0; i < n; i++) {
    string line;
    getline(cin, line);
    // count the words of line, print the count
}
```

Lines `the quick  brown fox`, `  jumps   over` aur `the lazy dog  ` ke liye isne `4`, `2`, `3` nahi, `0`, `4`, `2` chhapa. 1st `getline` ko n wali line ka khaali baaki hissa mila, aur aakhri line kabhi padhi hi nahi gayi. `sc.nextInt()` aur `sc.nextLine()` wale Java ne bhi yahi chhapa. Fix: `cin >> n` ke baad `cin.ignore(numeric_limits<streamsize>::max(), '\n')`; Java me line 1 `br.readLine()` se padh kar parse karo.

**Hal kiya udaharan 3: debug output.** Wo 1st din chhapo jab balance 0 se neeche jaaye, ya -1. Testing me aap har din ka balance dekhna chahte ho, to use **stderr** (`cerr`, `System.err`) par chhapo aur jawab stdout par. Terminal dono dikhata hai:

```text
day 1: balance 5
day 2: balance 3
day 3: balance -1
day 4: balance 0
day 5: balance -3
day 6: balance -1
first negative day = 3
```

Judge sirf stdout milata hai aur bas aakhri line dekhta hai. Local par `./a < in.txt 2>/dev/null` se jaancho. `cout` par hoti to debug lines har test ko Wrong Answer bana deti.

> **Note:** `cerr` har item ke baad flush karta hai, to 10^5 debug lines phir bhi time limit kha sakti hain. Final submit se pehle unhe hatao.
