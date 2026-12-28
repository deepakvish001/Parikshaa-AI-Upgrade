## Samasya

**Wo scale, turn aur shift dhoondho jo pehle map ko doosre par sabse kam bharose wale squared error ke saath le jaayein.**

```text
Input            Output
1                2.000000 0.000000
4                0.000000 -1.000000 0.000000
0 0 0 1 1 1 1    1.000000 0.000000 0.000000
2 0 0 1 5 1 1    0.000000 0.000000 1.000000
0 2 0 -3 1 1 3   1.000000 1.000000 1.000000
0 0 2 1 1 5 5
```

Pehle map ka ek unit doosre ke do unit hai, uski pehli direction doosri ki taraf hai, aur zero (1, 1, 1) par jaata hai.

## Samasya samjho

- `R` columns par chalta hai, isliye patthar rows mein hon to `a @ R.T` likhte hain.
- Mirror ka determinant -1 hai aur wo mana hai, chahe misfit 0 ho.
- Saare patthar ek jagah hon to scale 0 hai aur sirf shift ka matlab hai.

> **Note:** Yahi tareeka chehre ke do scans, do protein shapes ya do bhashaon ke word vectors ko ek doosre par baithata hai.

## Hal tak pahuncho

### Example 1: beech ke aas paas do sapaat points

Pehle map par (1, 0), (-1, 0) aur doosre par (0, 3), (0, -3) lo, bharosa 1. Dono ke beech 0 hain. Table mein direction ek se direction do par 6 hai aur baaki 0. Turn 90 degree hai, pehle map ka spread 2 hai, isliye scale 6 / 2 = 3 aur misfit 0 hai.

**Kyun ye example?** Table ki ek hi entry direction aur scale dono bata deti hai, isse dikhta hai ki table kya jodti hai.

### Brute force

Bahut se turns try karo, har ek ke sabse achhe scale aur shift ke saath. Teen dimensions mein ek degree ke steps par bhi lakhon turns hain, aur jawab phir bhi mota hai.

### Optimal

Sabse achha shift beech ko beech par bhejta hai, isliye bharose wale beech ghatao. Tab turn par sirf $\sum w\, b^\top R\, a$ tika hai. Uski 3 by 3 table ko $U S V^\top$ mein todo; sum sabse bada $R = U D V^\top$ par hai, jahan $D$ mein 1, 1 aur wo sign hai jo determinant +1 kare. Scale $S$ ka signed sum hai, pehle map ke bharose wale spread se divide.

## Code likho

Input padho, `match_maps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Turn mein sign theek karna par scale mein nahi. Khoyi hui direction fit ke khilaaf jaati hai, isliye uski stretch ghatayi jaati hai.

**Centre karo, ek chhoti table banao, uske turns ulte karo, aur mirror ki keemat sabse kamzor direction se do.**
