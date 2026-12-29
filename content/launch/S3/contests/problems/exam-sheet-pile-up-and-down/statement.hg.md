**Batao kitne passes shuru hote hain, aur kul kitni baar pile ki kisi jagah ko dekha jaata hai.**

`pile[i]` upar se `i`-wi answer sheet ka roll number hai. `1` se `n` tak har roll number pile me theek ek baar hai. Sheets `1, 2, 3, ..., n` ke order me nikaalni hain.

- Pehla pass jagahon ko ek-ek karke **upar se neeche** dekhta hai. Jab bhi agla chahiye wala roll number dikhta hai, wo sheet nikaal li jaati hai aur phir uske baad wala number chahiye.
- Neeche pahunch kar upar kood kar nahi jaate: agla pass **neeche se upar** jaata hai, uske baad wala phir neeche, aur aise hi.
- Sheet `n` nikalte hi ruk jaate hain.
- Nikaali gayi sheet ki jagah ek khaali parchi reh jaati hai, to pile me hamesha `n` jagahein hoti hain, aur parchiyon ko bhi dekha jaata hai.
- Ant tak jaane wala pass `n` looks ka hai. Aakhri pass sheet `n` wali jagah par rukta hai.

Function `sheetPasses(pile)` likho (Python aur C me: `sheet_passes`) jo ye do numbers lautaye.
