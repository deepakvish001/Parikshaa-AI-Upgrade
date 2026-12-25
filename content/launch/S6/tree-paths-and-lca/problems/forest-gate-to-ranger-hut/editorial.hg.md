## Samasya

**Gate wali hut se hut x tak ki huts ki list do.**

```text
Input                 Output
8                     10 8 3 6
10 8 12 3 4 -1 15 6
6
```

Sample 1 ke tree me hut 6, hut 3 ki left hut hai. Hut 3, hut 8 ke neeche hai, aur 8 gate wali hut 10 ke neeche. Upar se padho to raasta 10, 8, 3, 6 hai.

## Samasya samjho

- Gate wali hut ko chhodkar har hut ke upar ek hi hut hai.
- Isliye gate se `x` tak theek ek raasta hai.
- Input me sirf left aur right links hain, upar wala link nahi.

> **Note:** Neeche dhoondhte waqt pata nahi ki `x` kis side hai. Upar chadhte waqt koi choice hi nahi hoti.

## Hal tak pahuncho

### Example 1: ek chhota fork

Tree `7 2 9 -1 5` aur `x = 9` lo. Upar wali huts note hoti hain: 2 aur 9, 7 ke neeche hain, aur 5, 2 ke neeche. 9 se shuru karke use jodo, 7 par chadho, use jodo. 7 ke upar kuch nahi. Ulta karne par jawab 7 9 hai.

**Kyun ye example?** Huts 2 aur 5 ko chadhai chhooti bhi nahi. Isse dikhta hai ki list me sirf raaste wali huts aati hain.

### Brute force

Jungle ki har hut ke liye `x` se upar chadho aur dekho ki wo hut milti hai ya nahi. Phir mili huts ko depth ke hisaab se lagao. Ye wahi chadhai baar baar karta hai, lambi line me 10^4 guna 10^4 steps tak.

### Optimal

Tree par level by level ek baar chalo aur har hut ke upar wali hut likh lo. Phir `x` se chadho: hut jodo, upar wali par jao, aur gate wali hut ke baad ruk jao. List neeche se upar bani hai, to use ulta karo. Tree par ek pass aur ek chadhai, yaani O(n).

## Code likho

Input padho, `routeTo` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:forest-gate-to-ranger-hut-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: list ko ulta karna bhool jaana, ya ek step pehle ruk kar gate wali hut chhod dena.

**Neeche ka raasta chahiye to upar ke links yaad rakho aur use ulta chalo.**
