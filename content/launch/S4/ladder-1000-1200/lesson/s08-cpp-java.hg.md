Ek hi plan 2 languages me alag-alag tareeke se fail hota hai. Ye wo jaal hain jo S4 me sabse zyaada marks kaatte hain.

**C++ ke jaal**

- **`map[key]` insert karta hai.** Gayab key ke liye `m[key]` padhna use 0 ke saath jod deta hai. Jab sirf dekhna ho, to `m.count(key)` ya `m.find(key)` use karo.
- **Comparator strict hona chahiye.** `a < b` (ya `a > b`) lautaao, kabhi `a <= b` nahi. Ties ko doosri key se todo, jaise naam.
- **`unordered_map` hack.** Codeforces par doosre log default hash ke against bane tests bhej sakte hain. Random salt wala hash jodo, jaise neeche ka program karta hai, ya `map` use karo.
- **`1 << 40` aur 64-bit cast.** `1LL << 40` likho, aur `(long long) a * b`, cast pehle factor par.
- **`/` aur `%` zero ki taraf round karte hain.** `-7 / 2` -3 hai, aur `-7 % 2` -1. Floor ke liye, ya mod m ki aisi value ke liye jo kabhi negative na ho, sign khud theek karo: `((x % m) + m) % m`.

**Java ke jaal**

- **`Arrays.sort(int[])` aur anti-quicksort.** Sort karne se pehle array shuffle karo, ya uski jagah `Integer[]` ya `ArrayList<Integer>` sort karo.
- **`Integer ==`.** `a.equals(b)` use karo, ya `int` values compare karo. 2 `Integer` objects par `==` sirf -128 se 127 tak true hai.
- **`HashMap` boxing.** `HashMap<Long, Integer>` dheema aur bada hai. `merge(key, 1, Integer::sum)` se gino, `getOrDefault(key, 0)` se padho, aur values chhoti hon to `int[]` use karo.
- **`(long) a * b`, `(long) (a * b)` nahi.** Doosra `int` me multiply karta hai aur galat value ko cast karta hai. Aur Java me `1 << 40` error nahi hai: ye chupchaap 256 deta hai. `1L << 40` likho.
- **`Math.floorDiv` aur `Math.floorMod`** floor aur kabhi negative na hone wala mod dete hain, jahan `/` aur `%` zero ki taraf round karte hain.

Neeche ka program har jaal ko uske ilaaj ke saath dikhata hai. Dono versions wahi 8 lines print karte hain.
