List ki copy banao jaisi wo export shuru hote waqt thi, har record ek baar, jabki tumhare padhte waqt naye records aate rehte hain.

Ek museum ko insurance ke liye catalogue ki aisi copy chahiye. Volunteers type karte rehte hain, aur pehli copy mein kuch records do baar the.

**`as_it_stood(client)` likho.** `client.page(offset)` ek call karta hai. Ye list ke pehle `offset` records chhodta hai, jaisi list **us waqt** hai, aur dict lautata hai:

- `"total"`: us waqt list mein kitne records hain;
- `"rows"`: uske baad ke records, jaise `{"no": "R-81", "title": "Brass lamp"}`. Kitne bhejne hain ye server tay karta hai: hamesha utne hi, bas jahan list khatam ho wahan kam.

In baaton par bharosa kar sakte ho:

- List mein **sabse naya record pehle** hai. Naya record hamesha sabse aage rakha jaata hai.
- Kuch hataaya ya badla nahi jaata, aur do records ka `no` ek jaisa nahi hota. `no` se ye pata nahi chalta ki kaunsa record purana hai.
- Naye records sirf do calls ke beech mein aate hain.

Export tumhari pehli call se shuru hota hai: jo records tab list mein hain wo copy mein aate hain, baad wale nahi. Zyada se zyada 2000 calls kar sakte ho.

**Copy ke har record ka `no` ek baar return karo, sabse naya pehle.**
