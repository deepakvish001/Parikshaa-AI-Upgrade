## Samasya

**Wo strengths dhoondo jo saare duels ko sabse achha samjhati hain, aur batao ki har ek kitni pakki hai.**

```text
Input    Output
1        0.925287 0.341488 -1.390488
3 1.00   1.119299 1.018459 1.263950
0 3 0
1 0 4
0 0 0
```

Version 0 ne version 1 ke khilaf zyadatar duels jeete, jo khud strong hai, isliye version 0 pehle hai jabki wo version 2 se kabhi mila hi nahi.

## Samasya samjho

- Asli duels mein sirf strengths ka farq maayne rakhta hai; zero house tay karta hai.
- `a` do baar gina jaata hai: `a` wins aur `a` losses.
- Doubt mein rivals ka doubt bhi shaamil hai.

> **Note:** Version 0 ne 4 mein se 3 jeete aur version 1 ne 8 mein se 5. Sirf win rate kabhi nahi batata ki wo kisse mile the.

## Hal tak pahuncho

### Example 1: ek hi rival, house

Jis version ka koi asli duel nahi par house ke saath 6 wins aur 2 losses hain, uska slope $6 - 8P$ hai. Wo $P = 0.75$ par 0 hai, isliye $s = \log 3 = 1.099$. Bend $8 \cdot 0.75 \cdot 0.25 = 1.5$ hai aur doubt $1/\sqrt{1.5} = 0.816$.

**Kyun ye example?** Isme dono kadam dikhte hain, balance aur bend, bina table ke.

### Brute force

Ek ek version ko balance karo aur ghoomte raho. Jodi mein sainkdon duels aur bahut chhota `a` ho to poora group dheere khisakta hai aur hazaaron rounds lagte hain.

### Optimal

Slope wins minus expected wins hai. Second derivatives matrix $H$ banate hain: diagonal ke bahar minus duels guna $P(1-P)$, diagonal par row ka sum aur house ka $2a P(1-P)$. $H \cdot step = slope$ solve karo, $L$ gire to step aadha karo, aur tab tak dohrao jab tak step bahut chhota na ho. Curve ek hi taraf mudta hai, isliye yahi ek choti hai. Aakhri $H$ ke inverse mein doubts ke square hain.

## Code likho

Input padho, `hidden_strength` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rounds * k^3) hai aur extra space O(k^2) hai.

Aam galti: $H$ ke diagonal ka seedha ulta lena. Ye rivals ki strengths ko pakka maan leta hai, isliye saare doubts chhote aate hain.

**Jeete aur expected duels ko balance karo, aur doubt ko choti ke mudne ki tezi se padho.**
