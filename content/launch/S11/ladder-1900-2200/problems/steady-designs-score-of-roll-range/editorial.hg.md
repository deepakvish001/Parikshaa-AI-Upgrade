## Samasya

**Har hisse `l..r` ke liye sabse bada `s` nikaalo jiske liye `s` designs kam se kam `s` baar aate hon.**

```text
Input       Output
5 2         2
5 5 2 2 5   1
1 4
3 5
```

Rolls 1 se 4 me 5 5 2 2 hain: do designs, do-do rolls, to score 2. Rolls 3 se 5 me 2 2 5 hain: do baar sirf design 2 hai.

## Samasya samjho

- Sirf designs ke counts matter karte hain, unke number ya hisse ke andar ka kram nahi.
- Sirf ek design wale hisse ka score 1 hai.
- Score kabhi length ke square root se zyada nahi hota.

> **Note:** Do aadhon ke scores se poore ka score nahi banta, isliye segment tree seedha madad nahi karta.

## Hal tak pahuncho

### Example 1: ek chhota slide

Hisse ke counts 3, 3 aur 2 hon: score 2 hai. Teesre design ka ek roll jodo: counts 3, 3, 3 aur score 3. Pehle design ka ek roll hatao: counts 2, 3, 3, to 3 tak sirf do designs pahunchte hain aur score phir 2.

**Kyun ye example?** Isse dikhta hai ki ek roll score ko zyada se zyada ek badalta hai.

### Brute force

Har hissa shuru se gino aur counts sort karo. Ye ek billion se zyada steps hain.

### Optimal

`count[design]` aur `at[k]` rakho, yaani kam se kam `k` rolls wale designs ki ginti. Roll jodne par ek count `t` hota hai aur sirf `at[t]` badhta hai, to score sirf `score + 1` tak ja sakta hai, aur tabhi jab `t` utna ho. Hataana ulti disha me waisa hi hai. Har badlav O(1) hai. Sawaalon ko `l` ke block se, phir `r` se sort karo aur ends sarkao. Kul milakar ends karib `n·√q` steps chalte hain.

## Code likho

Input padho, `steadyScores` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:steady-designs-score-of-roll-r-run]]

Time complexity O((n + q) · √q) hai aur extra space O(n + q) hai.

Aam galti: har sawaal ke baad score upar se dobara dhoondhna, ya use ghataana bhool jaana.

**Jab koi value sirf ek step khisak sakti hai, to use rakho aur theek karo, dobara mat nikaalo.**
