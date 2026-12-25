## Samasya

**`2^k` side wale farsh ki nal wali cell chhod kar saari cells L wale paver se dhako, aur har cell par paver ka number print karo.**

```text
Input   Output
2 1 4   2 2 3 0
        2 1 3 3
        4 1 1 5
        4 4 5 5
```

Nal row 1, column 4 par hai. Paver 1 beech ki un teen cells par baithta hai jo nal wale quarter me nahi hain. Ab har quarter me theek ek band cell hai, isliye har ek ko ek aur paver chahiye.

## Samasya samjho

- Number sirf paver ke naam hain; numbering ka koi bhi kram chalta hai.
- Har number teen baar aana chahiye aur ek `2 × 2` square me fit hona chahiye.
- Nal kahin bhi ho sakta hai, sirf kone me nahi.

> **Note:** Khali cells ki ginti `4^k - 1` hamesha 3 se divide hoti hai.

## Hal tak pahuncho

### Example 1: 4 by 4 farsh me nal row 3, column 2 par

Row 3, column 2 neeche-left quarter me hai. To pehla paver baaki teen quarters ki centre cells leta hai: (2,2), (2,3) aur (3,3). Ab nal aur in teen cells se har quarter me ek band cell hai. Har quarter `2 × 2` hai, to uski teen khali cells par ek-ek paver lagta hai.

**Kyun ye example?** Nal na kone me hai na pehle quarter me, isliye dikhta hai ki centre paver kaise chunte hain.

### Brute force

Pehli khali cell ko chaar L shapes me se ek se bharo aur atakne par peeche jao. Sirf har baar khali cell dhoondne me `k = 8` par karodon steps lagte hain.

### Optimal

Square ko chaar quarters me baanto. Nal ek me hai. Baaki teen quarters ki teen centre cells par ek paver rakho. Ab har quarter me ek band cell hai, jo aadhi side wala wahi sawal hai. Side 1 ka square already poora hai. Har call ek paver rakhti hai, isliye kaam cells ki ginti jitna hai.

## Code likho

Input padho, `paveFloor` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-shop-floor-l-tiles-one-run]]

Time complexity O(4^k) hai aur extra space O(4^k) for the floor, O(k) for the recursion hai.

Aam galti: Band cell kis quarter me hai ye check karte waqt current square ka kona jodna bhool jaana.

**Jab har hisse ko ek special cell chahiye, to wo cells khud bana do.**
