Campfire ke gird ek gol frame par `n` lanterns tange hain. Ghoomte hue, jagah `i` ka lantern level `a[i]` par jalta hai, jo `0` se `m - 1` tak ka number hai. Scouts ke paas plan `b` hai jo batata hai ki har jagah par kaunsa level dikhna chahiye.

Wo do kaam kar sakte hain. Pehla, frame ko `r` jagah ghumao (`0 ≤ r < n`): tab jagah `i` par wo lantern aata hai jo jagah `(i + r) mod n` par tha. Doosra, common button `x` baar dabao: har baar **har** lantern 1 badhta hai, aur level `m - 1` se `0` ho jaata hai.

Turn `r` **achha** hai agar kuch baar button dabane se ring plan se bilkul mil jaaye.

**Batao kitne turns achhe hain, aur sabhi achhe turns me se sabse kam kitni baar button dabana padta hai.**

Function `lanternTurns(n, m, a, b)` likho (Python aur C me: `lantern_turns`) jo ye do numbers lautaye.
