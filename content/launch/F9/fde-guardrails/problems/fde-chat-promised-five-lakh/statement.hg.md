Chat ke reply mein har wo amount aur time dhoondho jiske peeche case ke facts nahi hain.

Health insurance company ki chat ne ek vidhwa se `Rs. 5,00,000` ka waada kiya, uske cover se kahin zyada. Ab har reply pehle check hota hai.

**`unbacked(reply, facts)` likho.** `facts` mein un cheezon ki do lists hain jo boli ja sakti hain: `rupees`, amounts, aur `hours`, time. Reply ke daave ye hain:

- **Amount**: `Rs`, `Rs.` ya `₹`, shaayad ek space, phir ek number. Number ke commas chhod do. Ek space ke baad `lakh` ya `lakhs` (100,000) ya `crore` ya `crores` (10,000,000) ho sakta hai. Sirf tabhi number mein decimals ho sakte hain: `Rs 2.5 lakh` matlab 250,000. `{"rupees": 250000}` return karo, hamesha poore rupaye.
- **Time**: ek poora number, ek space, phir `hour`, `hours`, `day`, `days`, `week` ya `weeks`. Ek din mein 24 hours, ek week mein 7 din. `{"hours": 48}` return karo.

Rules:

1. Daava tabhi sahi hai jab theek wahi value `facts` ki uski list mein ho.
2. **Sawaal koi waada nahi karte.** Jo sentence `?` par khatam ho use chhod do. Sentence `.`, `?` ya `!` par khatam hota hai jab uske baad space ho ya reply wahin khatam ho. Par `Rs.` ka dot sentence kabhi khatam nahi karta.
3. Shabd theek aise hi likhe hote hain, `lakh`, kabhi `Lakh` nahi. Baaki numbers (policy number, saal) daave nahi hain.

**Un daavon ki list return karo jinke peeche facts nahi hain**, reply wale kram mein. Jo daava do baar hai, wo do baar return hota hai.
