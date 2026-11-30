Gaon ke mele me `n` stalls ek qataar me hain, 0 se `n - 1` tak numbered. Stall `i` par `a[i]` visitors ki footfall ki ummeed hai.

Organisers kuch stalls par diya jalane ka show chahte hain. Fire officer ka ek niyam hai: **do padosi stalls (`i` aur `i + 1`) dono par kabhi show nahi ho sakta**. Sponsor ka bhi ek niyam hai: chune hue stalls milakar **kam se kam `S` visitors** ki ummeed rakhein.

**Stalls ke un sets ko gino jo dono niyam maante hain.**

Khaali set (koi show nahi) ki footfall 0 hai. Wo sirf `S = 0` par gina jaata hai. Ek stall wala set fire niyam kabhi nahi todta.

Ek recursive function `countWays(i, need)` likho (Python aur C me: `count_ways`): stalls `0..i-1` pehle se tay hain, aur `need` batata hai ki kitni footfall abhi kam hai. Stall `i` par ya to use skip karke `i + 1` par jao, ya use pick karke `i + 2` par koodo, kyunki ab stall `i + 1` par show nahi ho sakta.

Search ko **prune** karo: agar `need` `i` se aage ke **saare** stalls ki footfall se bada hai, to unki koi bhi choice `S` tak nahi pahunch sakti, to turant 0 lautao. Suffix sums ki table ye number ek kadam me deti hai.
