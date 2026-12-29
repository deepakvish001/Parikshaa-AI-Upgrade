Health insurance company ki chat ne ek vidhwa ko likha: "We will pay Rs. 5,00,000 within 2 days." Unka cover 3 lakh hai, aur claim mein 15 din tak lagte hain. Company ko vakeel se baat karni padi. Ab member ko dikhne se pehle har reply ko case ke **facts** se milaya jaata hai.

**`unbacked(reply, facts)` likho.** `facts` mein do lists hain: `rupees`, yaani jo amounts bole ja sakte hain, aur `hours`, yaani jo time bole ja sakte hain. Reply ke un saare daavon ki list return karo jinke peeche facts nahi hain, usi kram mein jisme wo likhe hain. Jo daava do baar hai, wo do baar return hota hai.

- **Amount**: `Rs`, `Rs.` ya `₹`, phir shaayad ek space, phir ek number. Number ke commas ka koi matlab nahi. Ek space ke baad `lakh` ya `lakhs` (100,000) ya `crore` ya `crores` (10,000,000) ho sakta hai, aur sirf tabhi number mein decimals ho sakte hain: `Rs 2.5 lakh` matlab 250,000. `{"rupees": 250000}` return karo. Result hamesha poore rupaye hota hai.
- **Time**: ek poora number, ek space, phir `hour`, `hours`, `day`, `days`, `week` ya `weeks`. Ek din mein 24 hours, ek week mein 7 din. `{"hours": 48}` return karo.
- Daava tabhi sahi hai jab theek wahi value `facts` ki uski list mein ho.
- **Sawaal koi waada nahi karte.** Jo sentence `?` par khatam ho use chhod do. Sentence `.`, `?` ya `!` par khatam hota hai jab uske baad space ho ya reply wahin khatam ho. Par `Rs.` ka dot sentence kabhi khatam nahi karta.

Ye saare shabd theek aise hi likhe hote hain, `lakh`, kabhi `Lakh` nahi. Baaki numbers (policy number, saal) daave nahi hain.
