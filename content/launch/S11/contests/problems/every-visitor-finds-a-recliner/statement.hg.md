**Gino ki `n` visitors kitne tareekon se marks chun sakte hain jisse har visitor ko recliner mil jaaye.** Ginti modulo `1000000007` print karo.

- Aisle par marks `1, 2, 3, ...` hain, aur marks `p[1] < p[2] < ... < p[n]` par `n` recliners.
- Theek `n` visitors ek ke baad ek aate hain. Har ek pehle `1` se `p[n]` tak ka ek mark chunta hai; kai same mark chun sakte hain.
- Visitor us mark par jaata hai, **bade marks ki taraf** chalta hai, aur pehle khaali recliner par baith jaata hai (chune hue mark wala bhi ginta hai).
- Jise koi nahi milta wo chala jaata hai.
- Visitors alag log hain, to (1, 2) aur (2, 1) chunna alag tareeke hain.

Function `countChoices(p)` likho (Python aur C me: `count_choices`) jo ye lautaye.
