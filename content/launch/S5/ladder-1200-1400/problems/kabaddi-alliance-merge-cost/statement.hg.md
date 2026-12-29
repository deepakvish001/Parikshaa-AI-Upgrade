`n` teams ek row me khadi hain, aur team `i` ki strength `a[i]` hai. Shuru me har team apna alag alliance hai. Ek step me **bagal wale** do alliances judh kar ek ban jaate hain, aur iska prize dena padta hai:

`prize = (the strongest team in the left alliance) × (the strongest team in the right alliance)`.

Juda hua alliance unki jagah le leta hai. Ye tab tak chalta hai jab tak **ek** alliance bache, aur har step me tum chunte ho kaunsa padosi joda judega.

**Sabse kam kul prize print karo** (ek hi team ho to `0`).

Jaise strengths `6 2 4 5` me: `2`, `4` se judta hai (prize `2 × 4 = 8`), phir wo alliance `5` se (`4 × 5 = 20`), phir `6` baaki se (`6 × 5 = 30`). Total `58` hai, aur koi plan isse sasta nahi.

`leastPrize(a)` function likho (Python aur C me: `least_prize`) jo sabse chhota total lautaaye. `100000` teams tak, plans ek ek karke try karna namumkin hai, aur teams ke saare stretches wala dynamic program bhi bahut slow hai.
