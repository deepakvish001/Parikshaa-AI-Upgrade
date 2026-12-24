## Samasya

**Saare alag sabse lambe saanjhe tours me alphabetical order ka k-wa lautao.**

```text
Input   Output
abcd    acd
acbd
2
```

List abcd aur acbd hain. Sabse lambe saanjhe tours 3 cities ke hain, abd aur acd. Alphabetical order me abd pehla hai, to doosra acd hai.

## Samasya samjho

- Tours strings ki tarah milaye jaate hain, to ek string kai tareekon se banne par bhi ek hi baar gini jaati hai.
- Sirf sabse badi length allowed hai.
- k 10^12 tak ho sakta hai, to tours ek ek karke nahi likh sakte.

> **Note:** Ginti kisi bhi integer type se badi ho sakti hai, isliye use cap karte hain.

## Hal tak pahuncho

### Example 1: poora group chhodna

Maano 5 sabse lambe tours a se shuru hote hain, 3 b se, aur humein 7-wa chahiye. Pehle 5 me wo nahi hai, to k = 7 - 5 = 2 lo aur b wale group ke andar dekho. Ab agle letter ke liye yahi choice dohrao.

**Kyun ye example?** Bina list banaye k-wa dhoondhne ka poora idea yahi hai.

### Brute force

Har position jodi ke liye sabse lambi strings ka set rakho aur sort karo. Sets exponential badh sakte hain.

### Optimal

Jodi `(i, j)` ke liye har agla letter `c` dono suffix me uski pehli jagah par lo. Isse har string theek ek baar milti hai. Letter `c` tabhi allowed hai jab uske baad ki sabse lambi length abhi wali se ek kam ho. `(i, j)` ki ginti allowed letters ka jod hai, 10^12 se upar roki hui. Jawab banate waqt a se z tak try karo: k us letter ki ginti se bada ho to ghatao, nahi to letter lo aur jump karo.

## Code likho

Input padho, `kthTour` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:travel-kth-longest-tour-run]]

Time complexity O(26 · n · m) hai aur extra space O(n · m + 26 · (n + m)) hai.

Aam galti: upar, baayein aur diagonal cells ki ginti jodna, jo raaste ginta hai, strings nahi.

**k-wa dhoondhne ke liye har branch gino aur poori branch chhodo.**
