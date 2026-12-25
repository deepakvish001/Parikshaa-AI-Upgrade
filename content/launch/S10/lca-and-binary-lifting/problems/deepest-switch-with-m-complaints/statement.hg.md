Ek sheher ki supply `n` switch points ka ek tree hai. Point `1` main substation hai, aur baaki har point `i` ko point `parent[i]` se supply milti hai. Kisi point ko band karne par us point aur usse aage ki saari supply kat jaati hai.

Aaj `k` alag points se complaints aayi hain. Board ko lagta hai ki fault kisi aise switch ke neeche hai jo **in complaint points me se kam se kam `m`** ko cover karta hai. Kam se kam ghar disturb hon, isliye **cover karne wale points me se sabse gehra point batao**, yaani point `1` se lines ki ginti me sabse door. Agar kai barabar gehre hon, to sabse chhota number lo. Point khud ko bhi cover karta hai.

Har din ki list alag se solve karo. Function `deepestSwitch(n, parent, days)` likho (Python aur C me: `deepest_switch`) jo har din ke liye ek point lautaye.
