Ek badhai ke paas row me `n` boards khade hain. Har board apni thappe wali taraf (`1`) ya saada taraf (`0`) dikhata hai. Row abhi string `s` dikhati hai, aur khareedne wala chahta hai ki wo string `t` dikhaye.

Rack sirf ek tarah ka kaam karne deta hai: **aisa board `i` chuno jo sire par na ho aur `1` dikhata ho, aur uske dono padosi** `i−1` aur `i+1` **palat do**. Board `i` khud nahi badalta.

**Picks ki aisi list do jo `s` ko `t` bana de, ya batao ki koi list aisa nahi kar sakti.** List sabse chhoti hona zaroori nahi, par usme zyada se zyada `200000` picks ho sakte hain. Aisi koi bhi list chalegi.

Function `matchRows(s, t)` likho (Python aur C me: `match_rows`) jo chune gaye places kram me lautaye, ya na ho sake to kuch nahi (Python me `None`, C me `-1`). C me unhe `picks` me likho aur unki ginti lautao.
