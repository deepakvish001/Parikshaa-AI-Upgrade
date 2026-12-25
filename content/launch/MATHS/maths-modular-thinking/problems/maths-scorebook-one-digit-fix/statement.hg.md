Ek cricket league har match ko aisa code deti hai jo **11 ka multiple** hai (11 se divide karne par remainder `0`). Scorer ne ek code type kiya, aur tumhe shak hai ki theek ek digit galat hai.

Ek **fix** kisi ek position ki digit ko **alag** digit se badalta hai, taaki naya number 11 ka multiple ho jaaye. Code ki pehli digit kabhi `0` nahi hoti, to fix wahan `0` nahi rakh sakta. Do fixes alag hain agar wo alag position badalte hain ya alag digit likhte hain.

**Type kiye code ke fixes gino.** Ek bhi na ho to jawab `0` hai.

Function `waysToFix(code)` likho (Python aur C me: `ways_to_fix`) jo ye ginti lautaye. Code text ke roop me milta hai.
