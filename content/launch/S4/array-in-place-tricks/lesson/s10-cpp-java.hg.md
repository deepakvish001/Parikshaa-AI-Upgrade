**C++:**

- Cyclic sort me pehle seat nikaalo: `int j = a[i] - 1;`, phir `swap(a[i], a[j]);`. Call `swap(a[i], a[a[i] - 1])` sanyog se chal jaata hai, kyunki dono references swap se pehle le liye jaate hain. Haath se likha swap toot jaata hai: `a[i] = a[a[i] - 1];` ke baad agla `a[a[i] - 1]` **naya** `a[i]` use karta hai. Bachaaya hua index har roop me is jaal se bachata hai.
- Jis function ko `const vector<int>&` milta hai, wo mark nahi kar sakta. Copy lo, ya return se pehle `abs` ya `% n` se wapas theek karo.
- `abs(INT_MIN)` overflow hota hai. Sign marking sirf positive values ke liye safe hai.

**Java:**

- Array cells ke liye koi `swap` nahi. Temp use karo: `int t = a[i]; a[i] = a[j]; a[j] = t;`, aur `j` ko `a[i]` badalne se pehle nikaalo.
- Offset marking `a[a[i] % n] += n` lagbhag n · n tak pahunch sakti hai, jo n ke 46340 se upar hote hi `Integer.MAX_VALUE` paar kar jaati hai. `long[]` lo, ya sign wali trick.
- Asli value har baar padho: signs ke liye `Math.abs(a[i])`, offsets ke liye `a[i] % n`.
- Majority vote me `2 * real > n` bahut bade n par overflow ho sakta hai. `real > n / 2` integer division ke saath wahi test hai, aur ye kabhi overflow nahi hota.

> **Note:** Dono bhashaon me cyclic sort ko copy wale input par test karo. Wahi jagah hai jahan `a[i] != a[j]` ki jagah `i != j` hamesha chalta rehta hai.
