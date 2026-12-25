Mandir ke bagiche me point `(0, 0)` par ek sprinkler laga hai. `(x[i], y[i])` par `n` phool ke paudhe hain, number 1 se shuru. Paani jitni door chahiye utni door jaata hai.

Tum sprinkler ko seedha ek paudhe ki taraf karte ho, aur phir wo **anticlockwise** ek angle `T` ghoomta hai. Raaste ke har paudhe ko paani milta hai, ghoomne ke shuru aur ant par bilkul khade paudhon ko bhi. `T` 0 se lekar poore chakkar se kam tak hota hai.

Har pehle paudhe ke liye ek sabse chhota angle `T` hota hai jisse kam se kam `k` paudhon ko paani mile. **Wo pehla paudha batao jiska sabse chhota angle sabse kam ho.** Agar kai paudhon ka least angle same ho, to sabse chhota number lo.

Function `bestFlower(k, x, y)` likho (Python aur C me: `best_flower`) jo us paudhe ka number lautaye.
