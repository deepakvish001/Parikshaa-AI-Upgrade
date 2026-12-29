## Samasya

**Har gym ki income lines ko aise poore percentages me badlo jinka jod theek 100 ho, rule se, haath se nahi.**

## Samasya samjho

Slide par har round kiya number apne aap me sahi hai. Jod galat hai, kyunki har rounding thoda phenkti ya jodti hai. 3 barabar lines me ek point kho jaata hai. 33.7, 33.7 aur 32.6 me 34 + 34 + 33 = 101 aata hai.

Bahut log farak ko sabse badi line me jod dete hain. Kaam chal jaata hai, par koi nahi bata sakta ki membership ko hi kyun mila, aur 7 lines me use 2 ya 3 points bhi mil sakte hain.

> **Note:** Jo rule ek vaakya me bola ja sake, woh achhe decimal se zyada meetings bachata hai. "Points unhe milte hain jinka kaatne me sabse zyada gaya."

## Hal tak pahuncho

**Kyun ye example?** Sample 2 me dono mushkil cases hain. Kothrud me sab 3 lines ka barabar gaya, isliye tie-break faisla karta hai. Aundh me sab 4 lines ka 0.5 gaya aur 2 points kam hain. `RANK` sab 4 ko number 1 bolta aur 4 points baant deta: 102.

Steps: line ka jod, gym ka total, `/` se poora hissa, `%` se kata hua hissa, lines ko number, phir jahan number missing points ke andar ho wahan 1 jodo.

Kya kisi line ko 2 extra points chahiye ho sakte hain? Nahi. Har line 1 se kam khoti hai, isliye missing points lines se kam hi hote hain.

## Code likho

SQLite me 0 se divide karne par NULL aata hai. Total 0 wala `CASE` usse pehle hi 0 de deta hai.

[[code-tabs]]

## Jaancho aur seekho

Jis gym me paisa hai uske liye control `SUM(pct) = 100` dekho. 7 barabar lines aur NULL amount test karo. **Time complexity:** `B` bills ke liye `O(B log B)`.
