## Samasya

**Har booking ke liye wo price nikalo jo call ke din valid tha.**

## Samasya samjho

Booking par do dates hain, aur billing team galat wali use kar rahi thi. Vaada `booked_on` par hua tha; `fitted_on` ka usse koi lena dena nahi.

> **Note:** Customer se poochho ki end date ka matlab kya hai. Yahan `valid_to` wo aakhri din hai jis par price **hai**. Kisi doosre system mein wo bina price wala pehla din ho sakta hai, aur yahi query ek din se galat ho jaayegi.

## Hal tak pahuncho

HOME100 lo: 1 January se 30 June tak 799, phir 899 jiska end nahi hai. Ek booking 24 June ko hui aur 3 July ko fit hui. **Kyun ye example?** Dono dates badlav ke alag alag taraf hain, isliye galat date turant dikh jaati hai.

Price row tab sahi hai jab wo us din ya usse pehle shuru hui ho, aur us din se pehle khatam na hui ho. "Khatam nahi hui" ke teen roop hain: end NULL hai, end `''` hai, ya end us din ya uske baad hai. Khaali text NULL nahi hota, aur sort mein har date se pehle aata hai, isliye `valid_to >= booked_on` chupchaap mana kar deta hai.

## Code likho

Plan aur period par `LEFT JOIN` karo. Ek plan ke periods overlap nahi karte, isliye ek booking ko zyada se zyada ek row milti hai.

[[code-tabs]]

## Jaancho aur seekho

Pehle din ki booking, aakhri din ki booking, do prices ke beech ke khaali din ki booking, aur aise plan ki booking jo list mein hai hi nahi, sab try karo. Rows gino: utni hi honi chahiye jitni bookings hain. **Time complexity:** `B` bookings aur ek plan ke `P` prices ke liye `O(B * P)`, plan aur pehle din par index ho to kam.
