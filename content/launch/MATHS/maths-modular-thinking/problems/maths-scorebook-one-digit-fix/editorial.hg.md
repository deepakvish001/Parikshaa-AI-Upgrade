## Samasya

**Code ki theek ek digit badalkar use 11 ka multiple banane ke tareeke gino.**

```text
Input   Output
1090    1
```

1090 ke liye right se alternating sum `0 - 9 + 0 - 1 = -10` hai, jo 1 chhodta hai. Sirf pehli digit ko kaam ki nayi value 2 milti hai.

## Samasya samjho

- Fix me nayi digit purani se alag honi chahiye.
- Pehli digit `0` nahi ban sakti.
- Code itna lamba hai ki number me nahi rakh sakte.

> **Note:** `a ≡ b (mod 11)` matlab `a` aur `b` 11 se same remainder chhodte hain. Yahan `10 ≡ -1`, to 10 ki powers `1, -1, 1, -1, ...` chalti hain.

## Hal tak pahuncho

### Example 1: teen digit ka code

829 lo. Sum `9 - 2 + 8 = 15`, to `R = 4`. Pehli digit 8 ka sign `+` hai, to wo `8 - 4 = 4` bane: 429 = `11 × 39`. Beech ka 2 sign `-` wala hai, to 6 bane: 869 = `11 × 79`. Aakhri 9, 5 bane: 825 = `11 × 75`.

**Kyun ye example?** Teeno positions chalti hain, aur beech wali dikhati hai ki minus sign kya karta hai.

### Brute force

Har jagah dason digits try karo aur har baar poora number divide karo. `10^5` digits par ye bahut slow hai.

### Optimal

Right se place `p` par digit `d` ki value `d · 10^p` hai, jo mod 11 me `d · (-1)^p` hai. To code, alternating sum `R` ke congruent hai. Sign `s` par `d` ko `e` karne se badlaav `s(e - d)` hai. Chahiye `R + s(e - d) ≡ 0`. `s` 1 ya -1 hai, to `e ≡ d - sR`. 0 se 10 me theek ek value fit hoti hai. Wo tab ginti hai jab 9 se badi na ho, `d` se alag ho, aur leading zero na ho.

## Code likho

Input padho, `waysToFix` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-scorebook-one-digit-fix-run]]

Time complexity O(L) hai aur extra space O(1) hai.

Aam galti: negative remainder chhod dena, ya value 10 ko gin lena.

**11 ke liye right se digits ko alternating signs ke saath jodo.**
