## Samasya

**Sabse zyada matches batao jo order me chune ja sakein taaki har score pichhle se d zyada ho.**

```text
Input                 Output
7 2                   4
10 30 12 14 8 16 12
```

d 2 hai to 10, 12, 14 aur 16 length 4 ki chain banate hain. Isse lambi koi chain nahi.

## Samasya samjho

- Chune hue matches ka order wahi rehta hai, par wo lagataar hone zaroori nahi.
- `d` zero ho sakta hai, yaani barabar scores, ya negative, yaani girte scores.

> **Note:** Chain me x se pehle wala score tay hai: wo x minus d hi hoga.

## Hal tak pahuncho

### Example 1: beech me doosre numbers wali chain

d 3 lo aur scores 2, 8, 5, 8, 11. 2 par chain 1. 8 par abhi 5 nahi aaya, to 1. 5 par chain 2. Doosre 8 par 3, aur 11 par 4.

**Kyun ye example?** Pehla 8 jaldi aa gaya isliye kaam ka nahi, par doosra 8 kaam aata hai.

### Brute force

Har match ke liye pehle ke saare matches me x minus d dhoondho aur best chain lo. 100000 matches par ye karib 5 billion comparisons hain.

### Optimal

Ab tak dekhe matches se, har score par khatam hone wali best chain ki length rakho. Score x aane par nayi length x minus d ki stored length, na ho to 0, plus 1 hai. Ise x par rakho aur sabse badi yaad rakho. Baad me aaya barabar score kabhi chhoti chain nahi paata, to overwrite safe hai. Interviewer aage difference chhupa sakta hai; tab har position apna map rakhti hai.

## Code likho

Input padho, `longestChain` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-constant-gap-score-cha-run]]

Time complexity O(n) with a hash map, O(n log n) with a tree map hai aur extra space O(n) hai.

Aam galti: Sirf scores ka set dekhna, jisse match ka order bhool jaata hai. Ek aur galti scores ko pehle sort karna.

**Jab pichhli value theek theek pata ho, to dhoondhne ke bajaye map me dekho.**
