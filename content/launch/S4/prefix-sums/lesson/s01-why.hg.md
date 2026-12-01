Ek kirana dukaan socho jo apni bikri ek copy me likhti hai, har din ki 1 line. Mahine ke ant me malik poochhta hai: "5th se 12th tak kitna becha?" Phir: "Aur 10th se 25th tak?" Har sawaal ek **range sum** hai: array ke ek hisse ka jod, index `l` se index `r` tak, dono sire shaamil.

Tum dinon ko ek-ek karke jod kar jawab de sakte ho. 1 sawaal ke liye ye chalta hai. 10^5 numbers ke array par 10^5 sawaalon ke liye nahi chalta, aur contest aur interview bilkul yahi poochhte hain.

**Prefix sum** isko theek karta hai. Tum array par 1 pass lagate ho aur chalte jod (running totals) rakh lete ho. Uske baad har range sum sirf 1 ghataav hai: O(1) time, range chahe kitni bhi lambi ho.

Yahi idea kai aur sawaalon ka jawab deta hai. 2 tareekhon ke beech kitne din baarish hui? Kya koi aisi jagah hai jahan left side ka wazan right side ke barabar ho? Wallet pehli baar zero se neeche kab gaya? Numbers ke ek hisse ka XOR kya hai?

Ye chapter prefix array ko kadam-kadam banata hai. Phir range ka formula aur uska off-by-one jaal, prefix ki family (count, XOR, max), balance aur equilibrium ke sawaal, aur 64-bit numbers se overflow ka ilaaj. Har program C++ aur Java dono me hai.
