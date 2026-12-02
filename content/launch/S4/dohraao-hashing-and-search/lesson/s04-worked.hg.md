**Hal kiya udaharan 2: Surajkund ke dancers.** 12 dancers ek line me khade hain, har ek ek rang ke costume me. Photographer padosiyon ka aisa group chahta hai jisme kam se kam m alag rang dikhein. **Sabse chhota group kaunsa hai jo ye kar de?** Agar koi group nahi kar sakta, to -1 print karo.

Clue hai "sabse chhota group size jo chal jaaye". Haan ya na wala sawaal poochho: `ok(L)` = "kya theek L dancers ki koi window kam se kam m rang dikhaati hai?" Ye monotone hai: agar L ki window chalti hai, to uske bagal me 1 aur dancer jodo aur wo ab bhi chalti hai. To jawabon ki row F F F T T T hai, aur hume first true chahiye. Check ek count array ke saath length L ki fixed window hai: jo dancer aata hai use jodo, jo jaata hai use hatao, aur `distinct` rakho. Ye O(n) hai, to poori search O(n log n) hai.

Brute force har shuruaat try karta hai aur m rang milne tak right chalta hai: O(n²). Program dono ko 12 dancers par m = 4, 5 aur 6 ke liye chalata hai, aur phir C++ aur Java me ek hi generator se bani 300 random lines par. m = 6 ke liye kul sirf 5 rang hain, to jawab -1 hai: `ans` -1 se shuru hota hai aur kabhi set nahi hota.

> **Note:** Variable window bhi ise O(n) me hal karti hai. Jawab par binary search "sabse chhoti length" wale sawaal ko aisi fixed window me badal deta hai jis par tumhe pehle se bharosa hai. Jab window ke niyam par shak ho, contest me ye zyada safe raasta hai.

**Hal kiya udaharan 3: mithai ki dukaan ka register.** Mathura ki ek dukaan har biki mithai ki id likhti hai. Ids 10^9 tak jaati hain. Maalik ko ek list chahiye: mithaiyan is kram me ki kitni biki, sabse zyada pehle, aur tie par chhoti id pehle. Program input se 3 tests padhta hai.

Clue hai "har ek kitni": counts ka hash map. Phir "count se kram, tie id se" (id, count) pairs par comparator wala sort hai. Program wahi list 2nd tareeke se bhi banata hai: ids sort karo, barabar ids ke har run ko gino, phir count par stable sort runs ko id ke kram me rakhta hai. Har test par dono lists milti hain. 1 kaam ke liye 2 auzaar jaanna zaroori hai: jab hash map par attack ho ya wo bahut dheema ho, to sort-then-scan fallback hai.

C++ map safe hash use karta hai, aur Java code `Arrays.sort` se pehle shuffle karta hai. Section 5 dono samjhata hai.

**Dry run.** Ye hal kiye udaharan 1 ka range sawaal kadam-kadam hai: sorted times, aur "540 se 720 tak kitni trains?"

| kadam | x | lo | hi | mid | t[mid] | t[mid] >= x? | ans |
|---|---|---|---|---|---|---|---|
| 1 | 540 | 0 | 11 | 5 | 610 | haan, hi = 4 | 5 |
| 2 | 540 | 0 | 4 | 2 | 545 | haan, hi = 1 | 2 |
| 3 | 540 | 0 | 1 | 0 | 480 | nahi, lo = 1 | 2 |
| 4 | 540 | 1 | 1 | 1 | 545 | haan, hi = 0 | 1 |
| 5 | 721 | 0 | 11 | 5 | 610 | nahi, lo = 6 | 12 |
| 6 | 721 | 6 | 11 | 8 | 720 | nahi, lo = 9 | 12 |
| 7 | 721 | 9 | 11 | 10 | 905 | haan, hi = 9 | 10 |
| 8 | 721 | 9 | 9 | 9 | 830 | haan, hi = 8 | 9 |

Pehli search `ans = 1` par aur doosri `ans = 9` par khatam hoti hai, to 9 - 1 = 8 trains. 12 values ke liye har search ne 4 kadam liye, kyunki 2^4 = 16 ≥ 12. Player me `ans` column dhak do aur play dabaane se pehle khud nikaalo.
