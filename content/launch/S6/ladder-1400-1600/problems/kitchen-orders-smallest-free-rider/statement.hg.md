Ek tiffin kitchen me `k` delivery riders hain, number `1` se `k` tak. Minute `0` par sab free hain. Kitchen ko `n` orders milte hain. Order `i` minute `t[i]` par aata hai aur ek rider ko `d[i]` minutes tak busy rakhta hai.

Orders theek usi kram me baante jaate hain jisme wo aaye:

- Agar koi rider free hai, to **sabse chhote number** wala free rider order turant le leta hai.
- Agar saare riders busy hain, to order rukta hai. Wo us pehle minute par shuru hota hai jab koi rider free ho, phir se sabse chhote free number ke saath.

Jo rider minute `s` par shuru karta hai wo minute `s + d[i]` par phir free hota hai, aur usi minute me agla order le sakta hai. Baad wale orders ruke hue order se aage kabhi nahi jaate.

**Har order ke liye batao ki use kis number ka rider le jaata hai.**

Function `assignRiders(k, t, d)` likho (Python aur C me: `assign_riders`) jo ye numbers kram se lautaye.
