## Samasya

**Dinon ke har block ko ek baar test pile banao aur naapo ki baaki dinon ka average usse kitna door hai.**

```text
Input                           Output
1                               26.666667 20.000000
5 2                             23.333333
10.00 20.00 60.00 40.00 60.00
```

Pehle block mein teen din hain kyunki 5 mod 2 hai 1. Uska guess, 50, sirf 40 aur 60 wale dinon se aata hai.

## Samasya samjho

- Blocks diye hue kram mein hain; unmein pehle `n mod k` mein ek din zyada hai.
- Kisi round ka guess apne block ka koi din nahi leta.
- Final score errors ka average hai, saare dinon ka nahi.

> **Note:** Kisi hoshiyar model ko is simple rule se behtar hona hi chahiye. Agar nahi hai, to usne baaki columns se kuch kaam ka nahi seekha.

## Hal tak pahuncho

### Example 1: chaar dinon par teen rounds

Bikri 6, 10, 20, 12 aur `k` 3: blocks 6, 10, phir 20, phir 12. Round 1 ka guess 16 hai aur wo 10 aur 6 se chookta hai: 8. Round 2 ka guess 28 / 3, lagbhag 9.33, aur wo 10.67 se chookta hai. Round 3 ka guess 12 sahi hai: 0. Score lagbhag 6.22.

**Kyun ye example?** Blocks ki lambai alag hai, isliye rounds ke badle din ginne se doosra score aata.

### Brute force

Har round mein block ke bahar ke din jodne ke liye saare dinon par chalo. 50,000 din aur 50 blocks par sirf sums ke liye plain Python mein 2.5 million steps.

### Optimal

Round ka train sum poori bikri ka sum minus block ka sum hai, aur train size `n - size`. Isliye blocks par ek loop kaafi hai, aur har round sirf apna slice chhoota hai.

## Code likho

Input padho, `fold_errors` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Saare dinon ka average guess mein lena. Tab har test wale din ne apna guess banane mein madad ki hai, aur error asli se chhota dikhta hai.

**Har row theek ek baar test hoti hai, hamesha aise guess se jisne use dekha nahi.**
