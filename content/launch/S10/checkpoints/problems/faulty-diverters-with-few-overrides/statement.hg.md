Ek suspicious bag belt network ke junction `1` par khada hai aur use junction `n` wale inspection room tak pahunchana hai. `m` one-way belts hain; belt `i` `u` se `v` jaati hai aur `w` seconds leti hai.

**Working** junction par operator tay karta hai ki bag kis outgoing belt par jayega. **Faulty** junction par diverter aam taur par bag ko **apni marzi ki kisi bhi outgoing belt** par bhej deta hai. Operator ke paas `k` overrides hain. Har baar jab bag kisi faulty junction par khada ho, operator **diverter ke chalne se pehle** ek override kharch kar sakta hai, aur tab belt wo khud chunta hai. Override sirf us ek visit ke liye kharch hota hai.

`n` ke alawa kisi bina outgoing belt wale junction par pahuncha bag hamesha ke liye atak jaata hai. Bag `n` par pahunchte hi kaam ho gaya.

**Wo sabse chhota time `T` batao ki operator pakka kar sake ki bag `T` seconds ke andar `n` par pahunch jayega, faulty diverters kuch bhi karein.** Agar wo `n` tak pahunchna pakka kar hi nahi sakta, to jawab `-1` hai.

Function `guaranteedTime(n, k, faulty, belts)` likho (Python aur C me: `guaranteed_time`).
