## Samasya

**Har line ka test ke din wala plan dhoondo, aur speed ko usi plan se jaancho.**

## Samasya samjho

System ko sirf aaj yaad hai, aur ye ki kya badla. Kai asli systems aise hi hote hain: history aaj se peeche chal kar nikaalni padti hai.

> **Note:** Aise log par bharosa karne se pehle poochho ki wo kab shuru hua aur line khulne par row likhta hai ya nahi. Yahan nahi likhta, isliye do tarah ki lines ko test se pehle koi badlav nahi milta.

## Hal tak pahuncho

L-1 lo: 10 January tak HOME40, phir HOME100, aur 1 June se GAMER. Uska test 5 January, 14 February aur 20 July ko karo. **Kyun ye example?** Isme ek din pehle badlav se pehle ka hai, ek beech ka aur ek aakhri ke baad ka.

Peeche dekho to 5 January ko kuch nahi milta, aur aaj ka plan le lo to jawab GAMER aata hai. **Aage** dekhna aasaan hai. 5 January ke baad ke agle badlav ka `old_plan` HOME40 hai. 14 February ke baad wale ka HOME100 hai. 20 July ke baad koi nahi, yaani tab se kuch nahi badla, aur aaj ka plan sahi hai. Ek hi rule teeno par chalta hai, aur un lines par bhi jo kabhi nahi badli.

## Code likho

Subquery din aur `change_id` ke order se baad ka pehla badlav leti hai; `COALESCE` nahi milne par `lines` par jaata hai. `mbps * 100` ko `promised_mbps * 80` se compare karo, taaki koi division hissa na kaate.

[[code-tabs]]

## Jaancho aur seekho

Badlav wala din, ek din ke do badlav, aur 12 Mbps ka plan test karo, jahan 80% yaani 9.6 hai. **Time complexity:** `T` tests aur `C` changes ke liye `O(T * C)`; line aur din par index ho to lagbhag `O(T log C)`.
