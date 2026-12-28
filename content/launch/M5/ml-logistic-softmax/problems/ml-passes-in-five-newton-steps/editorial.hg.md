## Samasya

**Chhoti penalty wale logistic loss par diye hue Newton rounds karo, aur jab tak chhalaang loss ko badhaye use aadha karte raho.**

```text
Input         Output
1             2.507585741 2.507228215 2.507228204
4 1 3 0.100   -1.218104534 0.540432295
0.000 0.000
1.000 0
2.000 1
3.000 0
4.000 1
```

Pehli chhalaang mod 1.1, 2.5, 7.6 aur slope (0, -1) se aati hai. 3 rounds ke baad $J$ sirf aathve decimal mein badalta hai.

## Samasya samjho

- Slope candidates par sum hai, mean nahi.
- Base par wahi penalty hai jo weights par.
- Aadha karte waqt tulna round ke shuru wale loss se hoti hai.

> **Note:** Sabse neeche wale point ke paas har round mein sahi digits lagbhag double ho jaate hain. Isliye aksar 5 rounds kaafi hote hain.

## Hal tak pahuncho

### Example 1: ek weight, ek row

Ek clue 1 jiska result 1 hai, penalty 1, aur sirf ek weight, abhi 0. Slope -0.5 hai aur mod 0.25 + 1 = 1.25. Chhalaang -0.4 hai, isliye weight 0.4 ho jaata hai. Loss 0.693147 se 0.593015 par girta hai.

**Kyun ye example?** Ispar round ke chaaron points haath se check ho sakte hain.

### Brute force

Candidates aur clues ke jodon par loops har round n · d · d steps lete hain. 1600 candidates, 80 clues aur 12 rounds par ye lagbhag 120 million multiplications hain, seedhe Python mein bahut dheema.

### Optimal

1 ke column wala table rakho. Ek round scores banata hai, dono chances (pass ka aur fail ka, har ek safe formula se), ek product se slope aur weighted rows wale table ke ek product se mod. Is method ka aam roop $z + (y - p) / (p (1 - p))$ targets ke saath weighted least squares solve karta hai. Kaagaz par wo wahi hai; pakke candidate ke liye wo 0 ya 1 ko 0 se bhaag karta hai. $g$ aur $H$ mein aisa candidate slope mein sirf apna miss jodta hai aur mod mein kuch nahi. Jab saare candidates pakke hon, to $H$ lagbhag $\lambda I$ hota hai, chhalaang bahut badi hoti hai, aur aadha karna use wapas laata hai.

## Code likho

Input padho, `newton_passes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(steps (n d^2 + d^3)) hai aur extra space O(n d) hai.

Aam galti: Loss ko round hue chance ke logarithm se banana. Tab aadha karne wala hissa infinity ki tulna infinity se karta hai aur turant rukta hai, ya kabhi nahi.

**Chhote numbers se guna karo, bhaag kabhi nahi, aur utarne se pehle loss dekh lo.**
