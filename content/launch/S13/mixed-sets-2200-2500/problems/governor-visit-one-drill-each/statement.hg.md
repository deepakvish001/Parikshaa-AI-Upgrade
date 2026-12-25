Registan ke ek kile me drill ground hai. Uske calendar me din `1` se `days` tak hain. `m` companies hain. Company `i` ke paas `w` keemat ka tohfa hai aur drills ki ek list hai. Drill `[a, b]` din `a` se din `b` tak chalti hai, dono din shaamil.

Governor ek daura chunta hai: din `L` se `R` tak, jahan `1 ≤ L ≤ R ≤ days`. Wo drill ko tab **dekhta** hai jab uske saare din daure ke andar hon, yaani `L ≤ a` aur `b ≤ R`. Company apna tohfa tab deti hai jab governor uski **theek ek** drill dekhe. Koi drill na dekhe to kuch nahi milta. Do ya zyada dekhe to sipahi thak jaate hain aur tab bhi kuch nahi milta.

Daure ke har din ka kharch `fee` hai. **(Tohfon ka jod) − `fee` × (dinon ki ginti) ki sabse badi value nikaalo.** Governor ghar par bhi reh sakta hai, uski value `0` hai.

Ek company ki do drills overlap kar sakti hain, aur bilkul same bhi ho sakti hain. Tab bhi wo do drills gini jaati hain.

Function `bestVisit(days, fee, companies)` likho (Python aur C me: `best_visit`) jo ye value lautaye.
