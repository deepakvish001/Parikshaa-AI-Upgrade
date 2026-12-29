**Method `static void shoot(Vessel[] vessels, int[] need, Runnable dish)` likho.** Ye `need` ke har bartan ko `vessels[i].take()` se leta hai, `dish.run()` ek baar chalata hai, aur un sab ko `vessels[i].put()` se wapas karta hai. `m` bartan hain, `0` se `m-1`, aur `k` cooks; cook ke `need` mein **2 ya 3 bartan** kisi bhi order mein hain, aur ek bartan ek hi cook ke haath mein ho sakta hai.

Rules:

- Saare cooks `shoot` ek saath call karte hain, har ek apne thread par, `r` rounds tak. Parchiyon par kuch bhi likha ho, program **kabhi atakna nahi chahiye**.
- Jab `dish` chalti hai, cook ke haath mein theek parchi wale bartan hote hain, aur koi nahi.
- Jin cooks ki parchiyon mein koi common bartan nahi, wo **ek saath pakaa sakne chahiye**.
- `dish.run()` `RuntimeException` throw kar sakta hai (dish jal gayi). Bartan phir bhi wapas hote hain, aur exception caller tak pahunchti hai.

`take()` tab tak rukta hai jab tak bartan free na ho. Method ke aas paas ka program likha hua hai. Wo pehle bina common bartan wale do cooks se saath pakwa kar check karta hai. Phir rounds chalata hai aur dish ke minutes parchi ke har bartan ke use mein jodta hai.
