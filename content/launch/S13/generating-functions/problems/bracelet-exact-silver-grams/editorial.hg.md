## Samasya

**n beads ki wo rings gino jinka kul weight w hai; ghumi hui aur palti hui rings same hain.**

```text
Input   Output
4 1 2   2
1 1
```

Chaar ki ring par do bhaari beads sirf padosi ya aamne-saamne ho sakte hain, to jawab 2 hai.

## Samasya samjho

- `c_i` i gram wale kinds ki ginti hai. Barabar weight par alag kind ke beads alag hain.
- `n` 10^9 ke paas ho sakta hai, par `w` zyada se zyada 200000 hai.
- `w = 0` chalega: tab saare beads khaali wale hain.

> **Note:** Even ring me do tarah ke palat hote hain.

## Hal tak pahuncho

### Example 1: teen beads, kinds 1 aur 1, w = 1

Poore ghumaav ke alawa koi ghumaav row nahi bachata, kyunki 3, 1 ko divide nahi karta. Poora ghumaav 3 rows bachata hai. 3 me se har palat 1 row bachata hai: akela bead hi bhaari hai. Average (3 + 3) / 6 = 1 hai.

**Kyun ye example?** Har tarah ke moves aate hain, aur wo ek bracelet aasani se dikhta hai.

### Brute force

Beads ki saari rows try karo. Do kinds par bhi ye 2^n rows hain, karib 20 beads ke aage namumkin.

### Optimal

2n moves par bachi rows ka average lo. d barabar beads ke groups wale phi(d) ghumaav [x^w] P(x^d)^(n/d) rows bachate hain, to d ko w divide karna hoga. Odd ring ka palat ek akela bead aur (n-1)/2 jodi rakhta hai: P(x) · P(x²)^((n-1)/2). Even ring me n/2 palat bina akele bead ke hain aur n/2 palat do akele beads ke saath. Ye sab usi chhote polynomial ki powers hain. P · F' = e · P' · F se har coefficient pichhle m se milta hai, e kitna bhi bada ho. Kaam m · (w/1 + w/2 + ...) hai, sirf common divisors par.

## Code likho

Input padho, `countBracelets` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bracelet-exact-silver-grams-run]]

Time complexity O(√n + m · σ(w)), σ(w) is the sum of the divisors of w hai aur extra space O(w) hai.

Aam galti: even ring ke saare palat ke liye ek hi formula lagana. Unme se aadhe do beads se guzarte hain, aur wo do beads azaad hain.

**Symmetry P(x^d) ban jaati hai, aur bahut badi power ek chhoti recurrence.**
