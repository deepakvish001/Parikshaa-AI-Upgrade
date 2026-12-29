`n` laddoo ka box ek rule se toot-ta hai: **1 se zyada** laddoo wale box ko **do naye boxes** me daalte hain, `floor(n / 2)` aur `ceil(n / 2)` wale; theek **1** wala box nahi toot-ta. Ye tab tak chalta hai jab tak har box me 1 ho. Yaani 3 ke box se 1 aur 2, phir 2 se 1 aur 1: kul 5 boxes.

**`t` orders me se har `n` ke liye print karo ki kul kitne boxes bante hain, pehla bhi gin kar** (`n = 1` par `1`).

`countBoxes(n)` function likho (Python aur C me: `count_boxes`). Ye recursion hai, `countBoxes(n) = 1 + countBoxes(a) + countBoxes(b)`, `a` aur `b` dono halves, par `n` `2 · 10^9` tak ho sakta hai aur har box ek ek todna bahut slow hai. Tez tareeka dhoondo. Jawab `2147483647` paar kar sakta hai: 64-bit number use karo (C++ aur C me `long long`, Java me `long`).
