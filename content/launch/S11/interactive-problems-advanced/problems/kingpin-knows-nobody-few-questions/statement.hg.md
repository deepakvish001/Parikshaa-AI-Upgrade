Detective ke paas ek gang ke `n` members ki list hai, number `1` se `n`. **Kingpin**, agar koi hai, wo member hai jise baaki har member jaanta hai, aur jo baaki kisi ko nahi jaanta. Jaanna ek taraf ka hota hai: ho sakta hai `a`, `b` ko jaanta ho par `b`, `a` ko na jaanta ho.

Kuch bhi pata karne ka ek hi tareeka hai: kisi member se poochhna. Function `ask(a, b)` true deta hai agar member `a`, member `b` ko jaanta hai.

**Kingpin ka number lautao, ya -1 agar gang me koi kingpin nahi hai.** Tum `ask` ko zyada se zyada `3 * (n - 1) - L` baar bula sakte ho, jahan `L` sabse bada integer hai jiske liye `2^L ≤ n`. Ek bhi zyada call par program `Too many questions` likh kar band ho jaata hai.

Function `findKingpin(n)` likho (Python aur C me: `find_kingpin`). `n = 1` ho to akela member hi kingpin hai.
