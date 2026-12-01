Har udaharan me 1 bug hai, hamare tools ka chhapa exact message (GCC 13 aur OpenJDK 21, chhota kiya hua) aur fix. Theek kiye programs neeche hain.

**Hal kiya udaharan 1: ek sum jo kabhi set nahi hua.**

```cpp
int a[4] = {3, 1, 4, 1};
int sum;
for (int i = 0; i < 4; i++) sum += a[i];
cout << "sum = " << sum << "\n";
```

`g++ -std=c++17 -O2 -Wall -Wextra sum.cpp` kehta hai:

```text
sum.cpp:7:37: warning: 'sum' is used uninitialized [-Wuninitialized]
    7 |     for (int i = 0; i < 4; i++) sum += a[i];
sum.cpp:6:9: note: 'sum' was declared here
```

`-Wall` ke bina: koi message nahi, aur hamari machine par kismat se `sum = 9`; judge par kuch bhi chhap sakta hai. Java ise compile karne se mana kar deta hai:

```text
Main.java:5: error: variable sum might not have been initialized
        for (int i = 0; i < 4; i++) sum += a[i];
```

Fix: `int sum = 0;`.

**Hal kiya udaharan 2: end se 1 aage padhna.** `h = {2, 5, 4, 9}` me padosiyon ke beech sabse badi badhat:

```cpp
for (int i = 0; i < (int)h.size(); i++)
    best = max(best, h[i + 1] - h[i]);
```

Jab `i` 3 hai, `h[i + 1]` `h[4]` hai, jo hai hi nahi. Plain `-O2` build ne kismat se sahi jawab `largest rise = 5` chhapa. `-Wall` kuch nahi kehta. Jaanch wala build turant rukta hai:

```text
Error: attempt to subscript container with out-of-bounds index 4, but
container only holds 4 elements.
```

`-D_GLIBCXX_DEBUG` ke bina AddressSanitizer wahi padhna report karta hai:

```text
==17740==ERROR: AddressSanitizer: heap-buffer-overflow on address 0x502000000020
READ of size 4 at 0x502000000020 thread T0
    #0 0x55a3cc996925 in main rise.cpp:9
```

Java khud exception phenkta hai:

```text
Exception in thread "main" java.lang.ArrayIndexOutOfBoundsException: Index 4 out of bounds for length 4
	at Main.main(Main.java:6)
```

Fix: loop tab tak chalao jab tak `i + 1 < size`, taaki aakhri pair `h[2]`, `h[3]` ho.

**Hal kiya udaharan 3: bina crash ka overflow.** `n = 50000` logon ke beech pairs ki ginti n · (n − 1) / 2 hai:

```cpp
int n = 50000;
int pairs = n * (n - 1) / 2;
```

`n * (n - 1)` lagbhag 2.5 · 10^9 hai, jitna `int` me aata hai usse zyada. Plain build ne `pairs = -897508648` chhapa. `-fsanitize=undefined` line ka naam leta hai:

```text
pairs.cpp:6:19: runtime error: signed integer overflow: 50000 * 49999 cannot be represented in type 'int'
```

Java chupchap wahi `-897508648` chhapta hai: wahan overflow jaayaz hai. Guard line `assert pairs >= 0 : "pairs overflowed: " + pairs;` `java Main` me kuch nahi karti, par `java -ea Main` ruk jaata hai:

```text
Exception in thread "main" java.lang.AssertionError: pairs overflowed: -897508648
	at Main.main(Main.java:5)
```

Fix: hisaab `long long` (C++) ya `long` (Java) me karo. Theek kiye programs `assert` ko guard ki tarah rakhte hain.
