## Samasya

**Har score se doori ke saath badhta kiraya kaato, baad ke shabd chhupao, aur softmax weights return karo.**

```text
Input   Output
1       0.484380 0.515620 0.000000
3 2 3   0.312730 0.332900 0.354370
0 0 9   0.730290 0.269710 0.000000
0 0 0   0.211115 0.576115 0.212770
1 0 0   0.437823 0.562177 0.000000
0 1 0   0.589798 0.278601 0.131602
0 0 0
2 1 0
```

Teen heads hain, isliye `p = 2` aur ek head bachta hai jiska slope 1/4 hai. Uski doosri row ke jod 1.5, 0.75 aur 0 hain, aur softmax se aakhri line ke weights milte hain.

## Samasya samjho

- Row `i` seat `n - m + i` par hai, seat `i` par nahi.
- Slope head ka hota hai, doori seats ke jode ki.
- Mana ki hui seat ka weight theek 0 hai, score chahe jo ho.

> **Note:** Bade slope wale heads sirf aakhri kuch shabd dekhte hain; chhote slope wale door peeche tak. Ye niyam heads ko dono ke beech phailata hai.

## Hal tak pahuncho

### Example 1: chhe heads ke slopes

Yahan `p = 4` hai, to pehle chaar 1/4, 1/16, 1/64 aur 1/256 hain. 8 heads ki list 1/2, 1/4, 1/8, 1/16 aur aage aise hai. Do bache heads uski pehli aur teesri entry lete hain, 1/2 aur 1/8.

**Kyun ye example?** Do heads bachne par dikhta hai ki har doosra slope liya jaata hai, isliye koi slope dohraata nahi.

### Brute force

Heads, rows aur seats par loop karo aur har chhoti list ka softmax lo. Sahi hai, par ek ek score dheeme Python se guzarta hai.

### Optimal

Slopes do ki powers se banao. Doori ki ek table, shape `(m, n)`, banao aur use slopes ke saath broadcast karo. Negative doori wali seats ko minus infinity do, har row ki sabse badi value ghatao, aur aakhri axis par exponentials aur unka jod lo.

## Code likho

Input padho, `fading_weights` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(H·m·n) hai aur extra space O(H·m·n) hai.

Aam galti: Sabse badi value ghatane ke baad agle shabd chhupana. Agar wo value mana ki hui seat par thi, to saare allowed exponentials 0 ho sakte hain aur division nan deta hai.

**Pehle chhupao, phir sabse badi value dhoondho, phir softmax.**
