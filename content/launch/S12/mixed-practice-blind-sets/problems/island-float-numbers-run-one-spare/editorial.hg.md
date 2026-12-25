## Samasya

**Har island ke liye uske subtree ka sabse lamba run batao jab ek extra number paint kar sakte ho.**

```text
Input     Output
4         5 3 2 2
5 2 3 6
1 2 1
```

Island 1 ke paas 2, 3, 5 aur 6 hain, to 4 paint karne se do blocks judkar 5 ka run ban jaata hai.

## Samasya samjho

- Run bina gap wale numbers hain, aur copies ek hi baar ginti hain.
- Spare ek gap bhar sakta hai ya ek block badha sakta hai.
- Har island ka jawab alag, uske apne subtree se.

> **Note:** Ek float ho to bhi jawab 2 hota hai.

## Hal tak pahuncho

### Example 1: do blocks aur ek gap

Maano ek group ke paas 20, 21 aur 24 hain. Block 20 se 21 ki length 2 hai, to spare se 3. Ab 23 aata hai aur block 23 se 24 banta hai. Dono blocks ke beech sirf 22 missing hai, to run 20 se 24, length 5.

**Kyun ye example?** Lamba run tab dikhta hai jab doosra block update hota hai, aur uske liye gap ke paar dekhna padta hai.

### Brute force

Har subtree ke numbers shuru se jama karo aur har number se chalo. Islands ki ek lambi line par ye lagbhag n squared ka aadha hota hai.

### Optimal

Sorted distinct numbers par ek array me har block ke dono sire rakho. Naya number apne padosi blocks se judta hai, phir teen lengths mumkin hain: block plus ek, ya block, gap aur kisi bhi taraf ka agla block. Blocks sirf badhte hain, to best kabhi ghatta nahi. Heavy child ka structure bachao aur subtree ke baaki hisson ke numbers jodo. Koi number sirf apne se kam se kam dugne group me jaata hai, to lagbhag log n baar judta hai. Light child ka jawab nikalne ke baad uska joda hua saaf karo.

## Code likho

Input padho, `longestRuns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:island-float-numbers-run-one-s-run]]

Time complexity O(n log² n) or better hai aur extra space O(n) hai.

Aam galti: light subtree saaf karne ke baad best length reset karna bhool jaana, jisse sibling ko wo run dikhta hai jo hai hi nahi.

**Chhote ko bade me jodo, aur jodte waqt hi jawab likho.**
