## Samasya

**Blade ke ek step ko teen tarah se naapo: saari khisak milkar, seedhi doori, aur sabse lambi khisak.**

```text
Input             Output
2                 7.000000 5.000000 4.000000
2                 11.000000 7.000000 6.000000
1.00 2.00
4.00 -2.00
3
0.00 0.00 0.00
2.00 -3.00 6.00
```

Step 3 aur -4 hai, isliye teen lambaiyan 7, 5 aur 4 hain.

## Samasya samjho

- Step ka matlab end minus start hai, sirf end nahi.
- -4 ki khisak utni hi lambi hai jitni 4 ki.
- Output ka kram L1, L2, max hai.

> **Note:** Max norm kabhi L2 se bada nahi hota, aur L2 kabhi L1 se bada nahi. Apna jawab jaanchne ka ye tez tareeka hai.

## Hal tak pahuncho

### Example 1: teen motors ki chhoti chaal

1, 1, 1 se 2, -1, 3 tak. Khisak 1, -2 aur 2 hain, size 1, 2 aur 2. Unka sum 5 hai. Squares 1, 4 aur 4 ka sum 9, jiska root 3 hai. Sabse bada size 2 hai.

**Kyun ye example?** Ek khisak negative hai, isliye sign bhoolne par 5 ki jagah 1 aata.

### Brute force

Loop se motors par jao aur teen values saath rakho: sum, squares ka sum aur ab tak ki sabse badi. Ye sahi hai, dheema sirf isliye ki Python 40,000 numbers ek ek karke dekhta hai.

### Optimal

Arrays ko ek baar ghatao aur har value ka size lo. Usi ek array se sum, squares ke sum ka root aur maximum padho. Har ek ek hi pass hai, isliye time `d` ke saath badhta hai.

## Code likho

Input padho, `three_lengths` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d) hai aur extra space O(d) hai.

Aam galti: Sign hatane se pehle maximum dhoondhna. Tab -18 ki khisak 3 ki khisak se haar jaati hai.

**Step nikaalo, sign hatao, phir naapo.**
