Exam ke baad invigilator ke paas `n` answer sheets ka ek pile hai. `1` se `n` tak har roll number pile me theek ek baar hai. `pile[i]` upar se `i`-wi sheet ka roll number hai.

Use sheets `1, 2, 3, ..., n` ke order me nikaalni hain. Wo sheets ko ek-ek karke **upar se neeche** dekhta hai. Jab bhi use agla chahiye wala roll number dikhta hai, wo sheet nikaal leta hai aur phir uske baad wala number dhoondhta hai.

Neeche pahunch kar wo upar kood kar nahi jaata. Uska agla pass **neeche se upar** jaata hai, uske baad wala phir neeche, aur aise hi. Sheet `n` nikaalte hi wo ruk jaata hai.

Nikaali gayi sheet ki jagah ek khaali parchi reh jaati hai, to pile me hamesha `n` jagahein hoti hain, aur wo parchiyon ko bhi dekhta hai. Ant tak jaane wala pass `n` looks ka hai. Aakhri pass sheet `n` wali jagah par rukta hai.

**Batao wo kitne passes shuru karta hai, aur kul kitni baar pile ki kisi jagah ko dekhta hai.**

Function `sheetPasses(pile)` likho (Python aur C me: `sheet_passes`) jo ye do numbers lautaye.
