Nadi chadh rahi hai, isliye gaon ko poori raat, minute `0` se minute `L` tak, kinare par nazar rakhni hai. `n` gaon walon ne madad ka haath badhaya hai. Gaon wala `i` minute `s` par aa sakta hai aur minute `e` tak rukta hai.

Aapko kuch log chun kar unhe ek kram me rakhna hai, ye hai **pehra list**:

- list ka pehla aadmi minute `0` par aata hai;
- har agla aadmi apne se pehle wale ke jaane se **kam se kam `h` minute pehle** aana chahiye, taaki use kamzor jagah dikhayi ja sake (`next s ≤ previous e − h`);
- list ka aakhri aadmi minute `L` tak ya uske baad tak rukta hai.

Chuna hua aadmi hamesha apne `s` par aata hai aur apne `e` par jaata hai.

**Valid pehra list me kam se kam kitne log honge? Koi list na ban sake to `-1`.**

Function `fewestWatchers(n, L, h, s, e)` likho (Python aur C me: `fewest_watchers`) jo ye ginti lautaye.
