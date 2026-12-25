Planetarium me ek lamba aisle hai jispar marks `1, 2, 3, ...` hain. Marks `p[1] < p[2] < ... < p[n]` par `n` recliners hain.

Theek `n` visitors ek ke baad ek aate hain. Har visitor pehle `1` se `p[n]` tak ka ek mark chunta hai; kai visitors same mark chun sakte hain. Visitor us mark par jaata hai, **bade marks ki taraf** chalta hai, aur pehla khaali recliner milte hi baith jaata hai (chune hue mark wala bhi ginta hai). Jise koi nahi milta wo show chhod deta hai.

**Gino ki `n` visitors kitne tareekon se marks chun sakte hain jisse har visitor ko recliner mil jaaye.** Visitors alag alag log hain, to (1, 2) aur (2, 1) chunna alag tareeke hain. Ginti modulo `1000000007` print karo.

Function `countChoices(p)` likho (Python aur C me: `count_choices`) jo ye lautaye.
