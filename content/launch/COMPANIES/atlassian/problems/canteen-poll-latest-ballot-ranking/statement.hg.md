Ek college canteen agle hafte ke menu ke liye poll chalata hai. `m` dishes hain, number `1` se `m`. Ballots ek ke baad ek aate hain, number `1` se `n`. Ballot me student ka number aur 0 se 3 alag dishes hoti hain, pehli pasand se teesri tak.

- Usi student ka naya ballot purane ko **poori tarah replace** karta hai.
- 0 dishes wala ballot student ka vote wapas le leta hai.

Har dish ke teen numbers hain: kitne current ballots ne use pehle, doosre aur teesre number par rakha. **Saari `m` dishes ko rank karo.** Zyada first places wali upar; barabar ho to zyada second places; phir zyada third places. Teeno barabar hon to jis dish ne **apne abhi wale teen numbers pehle paaye** wo upar. Wo bhi barabar ho to chhota dish number upar.

Ballot `t` par dish ke naye numbers tabhi maane jaate hain jab ballot `t` ke baad uske teen numbers me se kam se kam ek, theek pehle se alag ho. Yaani same pasand dobara bhejne se kuch nahi badalta. Jis dish ke numbers kabhi nahi badle, uska time `0` hai.

Function `rankDishes(n, m, voters, ballots)` likho (Python aur C me: `rank_dishes`) jo dishes lautaye, best pehle.
