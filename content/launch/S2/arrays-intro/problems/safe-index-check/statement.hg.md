**Har type kiye number `k` ke liye locker `k` ke paise print karo, ya `INVALID` agar wo locker hai hi nahi.**

`n` lockers `0` se `n - 1` tak numbered hain. Typed number **negative** ya **bahut bada** ho sakta hai, aur program crash nahi hona chahiye. Pehle `n` amounts order me, phir `q` locker numbers milte hain.

Amounts array me rakho aur `isValidIndex(a, k)` likho, jo true return kare agar `k` array `a` ke kisi asli box ka index hai, warna false. Program `a[k]` tabhi print karta hai jab ye true de.

Locker me 0 rupees ho sakte hain: tab `0` print karo, kyunki wo maujood hai. Ek number kai baar type ho sakta hai.
