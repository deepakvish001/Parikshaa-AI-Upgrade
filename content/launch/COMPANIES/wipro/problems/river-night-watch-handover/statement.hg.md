Kinare par minute `0` se minute `L` tak nazar rakhni hai. Gaon wala `i` minute `s` par aata hai aur minute `e` tak rukta hai. **Valid pehra list me kam se kam kitne log honge? Koi list na ban sake to `-1`.**

Pehra list chune hue logon ka kram hai:

- pehla aadmi minute `0` par aata hai;
- har agla aadmi pichhle ke jaane se **kam se kam `h` minute pehle** aaye (`next s ≤ previous e − h`);
- aakhri aadmi minute `L` ya uske baad tak rukta hai.

Chuna hua aadmi hamesha apne `s` par aata hai aur `e` par jaata hai.

Function `fewestWatchers(n, L, h, s, e)` likho (Python aur C me: `fewest_watchers`) jo ye ginti lautaye.
