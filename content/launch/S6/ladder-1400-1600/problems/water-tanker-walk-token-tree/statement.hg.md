Ek water tanker har ghar ko queue me token deta hai. Tokens ke numbers alag hain, aur wo ek-ek karke `a[1], a[2], ..., a[n]` order me aate hain.

Ek helper inhe tree jaise board par lagata hai. Pehla token sabse upar lagta hai. Har agla token upar se shuru karta hai. Agar wo wahan ke token se chhota ho to left, warna right, jab tak khaali jagah na mile. Wahin lagta hai.

Token lagane ke baad helper uske paas khada rehta hai. Agla lagane ke liye use pichhle token se naye token tak **tree ke links ke saath** chalna padta hai, har link ek step.

**In `n - 1` walks ke total steps batao.** Walk naya token lagne ke baad wale tree me naapi jaati hai.

Function `totalWalk(n, a)` likho (Python aur C me: `total_walk`) jo total lautaye.
