## Samasya

**Har import ko ek hi `run` se guzaro, ek step ke saath jo har kism ko likhna hai aur ek hook jo wo likh sakti hai.**

```text
Input                      Output
2                          2 ravi:20 x:1 closed-2
pair 3 ravi=20 mina= x=1   2 bus7 bus7 closed-2
plain 2 bus7 bus7
```

Row `mina=` mein value nahi hai, isliye pair kism apni teen mein se do rows save karti hai. Plain kism dono rows save karti hai, chahe wo barabar hon.

## Samasya samjho

- `parse` likhna zaroori hai, kyunki koi ek jawab har format par nahi baithta.
- `change` likha ja sakta hai. Uska default record wapas deta hai, isliye zyada kism uska naam bhi nahi leti.
- `saved` ek run ko ginta hai, isliye wo `run` ka variable hai, field nahi.

> **Note:** Kism andar se `run` ko call nahi karti. `run` unhe call karta hai.

## Hal tak pahuncho

### Example 1: ek school jo apne marks import karta hai

`PairImporter` par bani ek kism naam chhupati hai: uska `change` `someone` return karta hai. Rows `asha=71 blank` aati hain. Pehli parse hoti hai, badalti hai aur save hoti hai. Doosri kharab hai, isliye hook use dekhta hi nahi. Store ko `someone` aur `closed-1` milta hai.

**Kyun ye example?** Nayi kism ne ek chhota method likha aur phir bhi use parse, save, ginti aur close sab mila.

### Brute force

Har kism ko apna `run` likhne do. Teen loop mein koi buraai nahi dikhti. Phir store ko `close` chahiye, do loop mein wo jud jaata hai, aur teesra store ko khula chhod deta hai.

### Optimal

Loop, checks, ginti aur close sab ke liye same hain, isliye wo `Importer` mein ek baar hain. Format ka farak ek khula method hai. Record badalne ki kabhi kabhi wali zaroorat default wala hook hai, isliye jise nahi chahiye use kuch nahi karna padta.

```text
     Importer «abstract» ----------> «interface» Store
     run(rows)       fixed           save(record)
     parse(row)      must be written close(saved)
     change(record)  hook, optional
       ^          ^           ^
       |          |           |
     Plain       Pair      First (the program's)
     Importer    Importer
       ^          ^
     Once       Tagged  (the program's, with a change)
```

## Code likho

Ek `Importer` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) for a run hai aur extra space O(1) hai.

Aam galti: `PairImporter` mein `run` dobara likhna kyunki jaldi lagta hai. Tumhari apni kism phir bhi pass hoti hain. Us par bani kism `change` likhti hai, aur use koi call nahi karta.

**Jo har kism ko kehna hi hai use khula chhodo, aur jo sirf kuch ko kehna hai use bina nuksaan wala default do.**
