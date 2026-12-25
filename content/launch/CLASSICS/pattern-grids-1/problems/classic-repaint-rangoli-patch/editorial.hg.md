## Samasya

**Start tile ke aas paas wala juda hua same colour ka patch hi repaint karo.**

```text
Input     Output
3 4       5 5 2 2
1 1 2 2   2 5 5 2
2 1 1 2   2 2 2 1
2 2 2 1
0 0 5
```

Start tile ka colour 1 hai. Us se side steps lekar colour 1 ki teen aur tiles tak pahunchte hain, to ye chaaron 5 ban jaati hain. Doosra 1 sirf kone se juda hai, to wo 1 hi rehta hai.

## Samasya samjho

- Sirf upar, neeche, left aur right ke steps do tiles ko jodte hain.
- Patch start tile ke purane colour se tay hota hai.
- Wahi colour kisi aur jagah bhi ho sakta hai aur use nahi badalna.

> **Note:** Jab naya colour purane ke barabar ho, to kuch nahi badalna, aur is case ko alag se sambhalna padta hai.

## Hal tak pahuncho

### Example 1: ek U turn aur ek door wali tile

Rows `4 4 4`, `7 7 4` aur `4 7 4` lo, upar left se shuru karo, naya colour 2. Patch upar right tak jaata hai aur phir right side se neeche: 5 tiles. Neeche left wale `4` ke bagal me sirf `7` hai, to uska colour wahi rehta hai.

**Kyun ye example?** Patch ek mod leta hai, aur same colour ki ek tile us se kati hui hai. Dono galtiyan yahan dikh jaati hain.

### Brute force

Start tile mark karo. Poora floor baar baar scan karo aur marked tile ke bagal wali har purane colour ki tile mark karo. Lambe ghumavdar patch me lagbhag har tile ke liye ek scan lagta hai, yaani 300 by 300 floor par karib 8 billion checks.

### Optimal

Har tile ko bas ek baar dekhna hai. `old` bachao, wo `colour` ke barabar ho to ruk jao, warna start tile paint karke stack par daalo. Ek tile nikaalo, uske chaar padosi dekho, aur jiska colour ab bhi `old` hai use paint karke jodo. Paint hui tile ka colour `old` nahi rehta, to alag visited grid nahi chahiye. Har tile zyada se zyada ek baar judti hai, to kaam `R · C` ke saath badhta hai.

## Code likho

Input padho, `repaint` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-repaint-rangoli-patch-run]]

Time complexity O(R · C) hai aur extra space O(R · C) hai.

Aam galti: wo case bhoolna jab naya colour purane ke barabar ho. Tab paint hui tiles ab bhi bina paint jaisi dikhti hain, aur program khatam hi nahi hota.

**Cell ko list me jodte waqt paint karo, nikaalte waqt nahi.**
