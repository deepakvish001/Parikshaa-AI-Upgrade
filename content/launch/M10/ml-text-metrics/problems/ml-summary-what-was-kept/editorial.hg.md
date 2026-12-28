## Samasya

**Naapo ki chhote text ne reference ka kya bachaya, n words ke runs se aur usi kram wali sabse lambi list se, aur batch par mean lo.**

```text
Input                                  Output
1                                      0.375000 0.500000 0.388889 0.633333 0.833333 0.659420
2 2 2
5 bridge closed until friday evening
3 bridge closed friday
3 boats run again
3 again boats run
```

Runs mein do jodiyon ke recall 1/4 aur 1/2 hain, isliye pehla number 0.375 hai. Kram mein wo 3/5 aur 2/3 hain, mean 0.633333.

## Samasya samjho

- Recall reference se divide hota hai, precision summary se.
- Kram wale hisse mein words chhode ja sakte hain, par ulta kabhi nahi padhe jaate.
- Mean mein har jodi ka wazan barabar hai, lambi ho ya chhoti.

> **Note:** BLEU jaisa film score divide se pehle poore set ki gintiyan jodta hai. Yahan har jodi pehle poori hoti hai, phir mean liya jaata hai.

## Hal tak pahuncho

### Example 1: subah ki ferry

Reference `rain stops the morning ferry`, summary `rain the ferry`, n = 2, beta 1. Summary ke koi do padosi reference mein padosi nahi hain, isliye runs 0 dete hain. Kram mein teeno words bache: R = 3/5, P = 1, F = 0.75.

**Kyun ye example?** Achhi chhoti line beech ke words hata deti hai, isliye runs toot jaate hain par kram bacha rehta hai.

### Brute force

Common lambaiyon ki table cell by cell bharo. 5000 by 5000 words par ek jodi ke liye Python mein 25 million steps hain, aur batch mein kai jodiyan hain.

### Optimal

Ek cell ko upar wala cell, pichhla cell, aur words barabar hon to diagonal wala plus 1 chahiye. Pehla aur aakhri sirf upar ki row par tike hain, isliye ek array step poori row ka kaam kar deta hai. Pichhla cell phir row par ek running maximum hai. Runs ke liye bas do dictionaries aur chhoti gintiyan chahiye.

## Code likho

Input padho, `summary_scores` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total words + sum of L^2) hai aur extra space O(L) hai.

Aam galti: Mean recall aur mean precision se ek F nikalna. F values ka mean alag number hai.

**Gino, sahi lambai se divide karo, aur mean sirf bilkul ant mein lo.**
