## Samasya

**Har decorated function ko sirf `k` baar kaise chalne dein?**

```text
Input     Output
1 2 4     platform for 12001 (1)
P 12001   silent
P 12002   gate for 12003 (1)
G 12003   12004 late by 5 (1)
L 12004   runs 1 1 1
```

`a = 1` hai to doosri platform request silent hai, par gate ka apna counter hai aur wo ek baar bolta hai. Late function ka quota `2` hai aur use ek baar bulaya gaya. To teeno sach mein ek ek baar chale.

## Samasya samjho

- Silent call function ko nahi chalati, isliye uski run count wahi rehti hai.
- `minutes` jaise naam wale arguments function tak pahunchne chahiye.

> **Note:** `quota` ek hi decorator object hai jo do baar laga, phir bhi dono ginti alag rehti hai.

## Hal tak pahuncho

### Example 1: ek quota, do functions

`two = limit(2)` lo, jo `bell` aur `horn` par laga. Har baar `decorate` call hota hai aur apna `used = 0` banata hai. Bell teen baar bajao: do baar chalti hai, teesri call `None` lautati hai. Ab horn bajao: uska `used` abhi `0` hai, isliye chalta hai.

**Kyun ye example?** ek level upar rakha counter horn ki baari tak pehle hi bhar chuka hota.

### Brute force

Har announcement ke liye alag counter variable rakho aur har call se pehle comparison likho. Sahi hai, par har naye announcement ko naya counter aur naya `if` chahiye.

### Optimal

`@limit(3)` pehle `limit(3)` call karta hai, aur jo lautta hai wo function par lagta hai. Isliye teen layers hain. `limit` `k` yaad rakhta hai. `decorate` ko `fn` milta hai aur wo counter banata hai. `wrapper` ko arguments milte hain; counter `k` tak pahunch gaya ho to `None` lautata hai, warna ek jodkar `fn(*args, **kwargs)` lautata hai. Wrapper bahar wale function ka variable badalta hai, isliye `nonlocal` chahiye.

## Code likho

Input padho, `limit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: counter `limit` mein banana, jisse do functions ek quota baant lete hain, ya `used > k` jaanchna, jisse ek call zyada chal jaati hai.

**Argument sabse bahar, function beech mein, call andar, aur har state apne level par.**
