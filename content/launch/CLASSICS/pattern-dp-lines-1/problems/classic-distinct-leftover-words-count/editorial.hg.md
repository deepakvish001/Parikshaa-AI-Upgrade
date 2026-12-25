## Samasya

**String ke alag non-empty subsequences gino.**

```text
Input   Output
abab    11
```

abab me cards chunne ke 15 tareeke hain par alag shabd sirf 11 hain.

## Samasya samjho

- Bache cards apne kram me rehte hain, to shabd `s` ka subsequence hai.
- Alag cards se bane same shabd ek baar gine jaate hain.
- Jawab modulo `998244353` liya jaata hai.

> **Note:** Length 100000 tak hai, to ginti bahut badi hoti hai aur koi set in shabdon ko nahi rakh sakta.

## Hal tak pahuncho

### Example 1: end me ek repeat

x, y, x padho. x ke baad ek shabd hai: x. y ke baad teen: x, y, xy. Doosra x banata hai xx, yx, xyx aur phir se x. x purana hai, to total 6 hai, 7 nahi.

**Kyun ye example?** Isse saaf dikhta hai ki kaunse shabd do baar aate hain: jo pehle wale x ne bana diye the.

### Brute force

Shabdon ka set rakho aur har naye letter se har shabd badhao. Set har card par double ho sakta hai, to 25 letters ke aas paas limit aa jaati hai.

### Optimal

Jab letter `c` aata hai, to `c` par khatam hone wale shabd hain: har purana shabd aur uske baad `c`, aur akela `c`. Yani `total + 1` shabd. Isme pehle `c` par khatam hone wale sab shabd aa jaate hain, kyunki purane shabd sirf badhe hain. To `fresh = total + 1` lo, `total` me `fresh - ends[c]` jodo, aur `ends[c] = fresh` rakho. Ek pass aur 26 numbers kaafi hain.

## Code likho

Input padho, `countLeftovers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-distinct-leftover-word-run]]

Time complexity O(n) hai aur extra space O(26) hai.

Aam galti: subtract karke bina modulus jode remainder lena, jisse negative number bach sakta hai.

**Double ginti se bachne ke liye letter ki sabse nayi copy ko us par khatam hone wale saare shabd de do.**
