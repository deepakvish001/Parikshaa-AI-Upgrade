## Samasya

**Kai sawaalon ke liye `m` se `n` dots wale unlock patterns gino.**

```text
Input   Output
1       9
1 1
```

Length 1 ka pattern ek akela dot hai jisme koi line nahi, to rule use rok nahi sakta. Dots 9 hain, isliye jawab 9 hai.

## Samasya samjho

- Dots ka order matter karta hai: `1 → 2` aur `2 → 1` do alag patterns hain.
- Ek dot zyada se zyada ek baar use hota hai.
- Line kisi dot ke upar se tabhi jaati hai jab dono ends ke row numbers aur column numbers ka sum even ho.

> **Note:** Dots sirf 9 hain, to poori search chhoti hai. Galti tab hoti hai jab use har sawaal ke liye dobara chalao.

## Hal tak pahuncho

### Example 1: ek jump jo baad me legal ho jaata hai

Dot 4 se shuru karo. 6 wali line 5 ke upar se jaati hai, jo unused hai, to mana. Uski jagah 4 se 5 jao, phir 5 se 1. Ab 1 se 6 ja sakte ho, kyunki `1 → 6` kisi ke upar se nahi jaati, aur aage 5 ke upar wali lines chalengi.

**Kyun ye example?** Isse dikhta hai ki wahi line pehle mana aur baad me allowed ho sakti hai, to check ko used dots ka set chahiye.

### Brute force

Dots ke har group ka har ordering banao aur har line test karo. Ye lagbhag das lakh orderings hain, aur 10000 sawaalon me har baar ye karna namumkin hai.

### Optimal

Used dots ko 9 bit number me rakho. Jab coordinates ke dono sum even hon to beech ka dot `(a + b) / 2` hai, aur move tabhi legal hai jab wo bit set ho. Grid ko ghumane ya mirror karne se pattern legal rehta hai, to chaaro kone barabar ginti dete hain, aur chaaro edges bhi. Sirf dot 1, 2 aur 5 se search karo, unhe 4, 4 aur 1 weight do, aur har length ki ginti store karo. Phir har sawaal zyada se zyada 9 numbers ka sum hai.

## Code likho

Input padho, `countPatterns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-reading-room-tablet-do-run]]

Time complexity O(9! + t · 9) hai aur extra space O(9) hai.

Aam galti: Har jump ko mana kar dena. Used dot ke upar se jump legal hai aur bahut saare patterns jodta hai.

**Jab board symmetric ho, har tarah ke ek start se search karo aur multiply karo.**
