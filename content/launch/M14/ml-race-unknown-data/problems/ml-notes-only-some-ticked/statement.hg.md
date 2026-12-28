Mandir ke mele mein help desk ko sainkdon chhoti parchiyan milti hain. Kuch **khoyi hui cheezon** ke baare mein hain, baaki duniya bhar ki baaton ke. Ek volunteer ne khoyi cheezon wali parchiyon par tick lagana shuru kiya, unhe kahin se bhi uthate hue, aur phir ghar chala gaya. Isliye har tick wali parchi khoyi cheez ki hai, par **bina** tick wali parchi dono mein se kisi bhi tarah ki ho sakti hai.

**Bina tick wali har parchi ke liye batao ki wo khoyi cheez ke baare mein hai ya nahi.** Koi bhi tareeka chalega; sirf score gina jaata hai.

Desk data ke baare mein ye kehta hai:

- Kisi ne kabhi aisi parchi likh kar alag nahi rakhi jo pakka khoyi cheez ki *nahi* hai. Aisa ek bhi example nahi hai.
- Kisi ko nahi pata ki bina tick wali parchiyon mein se kitni kaam ki hain. Paanch mein ek ho sakti hai ya do mein ek, aur har case mein ye alag hai.
- Logon ke naam chhupane ke liye har shabd ko ek banaye hue shabd se badla gaya hai, har case mein naye tareeke se. Ek case ke andar ek shabd hamesha usi banaye hue shabd mein badla hai.
- Bahut saare shabd sab log likhte hain. Log alag alag cheezein khote hain, aur baaki parchiyan bhi alag alag kaaran se likhte hain.

**`find_wanted(ticked, others)` likho.** Dono parchiyon ki lists hain, aur ek parchi shabdon ki list hai. `others` ki har parchi ke liye ek number return karo, usi kram mein: khoyi cheez ki ho to 1, na ho to 0.

Judge ek test file ke saare cases ko ek saath leta hai. $TP$ wo kaam ki parchiyan hain jinhe tumne 1 diya, $FP$ wo bekaar ki jinhe tumne 1 diya, aur $FN$ wo kaam ki jinhe tumne 0 diya:

$$F_1 = \frac{2 \cdot TP}{2 \cdot TP + FP + FN}$$

File tab accept hoti hai jab $F_1$ **kam se kam 0.83** ho. Samples mein dikhaye jawab hamare apne solution ke hain; tumhare alag ho sakte hain.

Case ki pehli line ek ticket hai. Uske pehle do numbers judge ki raseed hain aur unmein koi ishaara nahi hai.
