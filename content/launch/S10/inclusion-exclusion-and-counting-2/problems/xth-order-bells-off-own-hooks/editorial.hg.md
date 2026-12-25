## Samasya

**Sorted list ki line x batao, jisme koi ghanti apne hook par nahi.**

```text
Input   Output
4 5     3 4 1 2
```

Teen orders ghanti 2 se shuru hote hain. To line 5, 3 se shuru hone walon me doosri hai: 3 4 1 2.

## Samasya samjho

- Orders hook by hook compare hote hain.
- Ghanti apne number wale hook par nahi latak sakti.
- List bahut lambi hai, par x zyada se zyada 10^18.

> **Note:** n = 20 par lagbhag 9 · 10^17 orders hain, aur n = 21 par 10^18 se zyada.

## Hal tak pahuncho

### Example 1: 4 ghantiyon ka pehla hook

Ghanti 1 hook 1 nahi le sakti. Wahan ghanti 2 ho to teen ghantiyan aur 3 hooks bachte hain, jinme ghanti 3 aur 4 ke apne hooks khaali hain: D(3,2) = 3 orders. To lines 1 se 3, 2 se shuru, aur 4 se 6, 3 se.

**Kyun ye example?** Isse dikhta hai ki block ka size is par depend karta hai ki bachi ghantiyon me kitno par rok hai.

### Brute force

Orders ek ek karke likho. x bada ho to bekaar.

### Optimal

m hooks bache hon aur f bachi ghantiyon ka apna hook khula ho, to ginti D(m,f) me D(m,0) = m!. Ek aur mana jodi un orders ko hatati hai jo use lete hain, jo D(m-1,f-1) hain: D(m,f) = D(m,f-1) - D(m-1,f-1). Hooks left se right bharo, ghantiyan chhote se bade try karo, aur har wo block ghatao jise x paar karta hai. Jab tak iske baad 20 se zyada hooks bache hon, har block 10^18 se upar hai, to sabse chhoti legal ghanti seedhe lo. Chhote n me pehle check karo ki x, D(n,n) se aage na ho.

## Code likho

Input padho, `xthOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:xth-order-bells-off-own-hooks-run]]

Time complexity O(n + 20^3) hai aur extra space O(n) hai.

Aam galti: block size ke liye factorials lena.

**x-vi cheez dhoondne ke liye blocks gino aur chhodo.**
