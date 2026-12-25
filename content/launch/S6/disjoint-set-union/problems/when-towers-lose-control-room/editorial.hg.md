## Samasya

**Har tower ke liye wo pehla fall batao jiske baad wo tower 1 tak nahi pahunch sakta.**

```text
Input     Output
7 5 4     -1 2 2 2 1 0 0
1 2
2 3
3 4
1 5
6 7
5 2 6 4
```

Tower 5 fall 1 par khota hai. Fall 2 tower 2 hatata hai, to towers 2, 3 aur 4 sab tab khote hain. Towers 6 aur 7 sirf aapas me jude hain, to unhe 0. Tower 1 sunai deta rehta hai.

## Samasya samjho

- Tower girne se bahut pehle kho sakta hai, ya kabhi nahi.
- Gire towers apne se guzarne wale raaste band karte hain.
- Jawab pehla aisa fall hai, aur wo kabhi ulta nahi hota.

> **Note:** Towers sirf girte hain, to ek baar khoya tower khoya hi rehta hai.

## Hal tak pahuncho

### Example 1: ek kamzor tower ke peeche ek branch

Cables 1-2, 2-3, 2-4, aur pehle tower 2 phir 3 girte hain. 2 aur 3 gire hue se shuru karo: sirf tower 1 sunai deta hai. 3 khada karo: uska raasta ab bhi nahi. 2 khada karo: towers 2, 3 aur 4 sab tower 1 tak pahunchte hain, to har ek ko 1.

**Kyun ye example?** Tower 3 doosre number par girta hai par pehle fall par hi kho gaya, jo ulta kram sahi pakadta hai.

### Brute force

Har fall ke baad tower 1 se dobara search karo aur naye gayab towers likho. 50000 falls par ye bahut slow hai.

### Optimal

Kahani ulti padho. Saare girne wale towers gira kar shuru karo, khade towers jodo, aur tower 1 wale set ko -1 do. Phir towers ko fall d se fall 1 tak khada karo. Jab bhi koi set tower 1 ke set me mile, uske saare members par k likho. Har leader par member list ise sasta banati hai, kyunki har tower ek hi baar label hota hai. Jinhe label nahi mila wo 0 rehte hain.

## Code likho

Input padho, `lostAfter` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:when-towers-lose-control-room-run]]

Time complexity O((n + m) · α(n)) hai aur extra space O(n + m) hai.

Aam galti: sirf khade kiye tower ko label karna, uske peeche wale towers ko nahi.

**Ulte deletions additions hote hain, aur union-find ko additions pasand hain.**
