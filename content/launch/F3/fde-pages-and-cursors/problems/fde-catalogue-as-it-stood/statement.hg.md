Ek museum ko insurance ke liye apne catalogue ki copy chahiye: "saare records jaise export shuru hote waqt the, har ek ek baar". Par tumhara export chalte waqt bhi volunteers naye records type karte rehte hain. Pehli copy mein kuch records do baar the.

**`as_it_stood(client)` likho.** `client.page(offset)` ek call karta hai. Ye list ke pehle `offset` records chhodta hai, jaisi list **us waqt** hai, aur dict lautata hai:

- `"total"`: us waqt list mein kitne records hain;
- `"rows"`: uske baad ke records, jaise `{"no": "R-81", "title": "Brass lamp"}`. Kitne bhejne hain ye server tay karta hai; ginti hamesha ek jaisi hai, bas jahan list khatam ho wahan kam.

List mein **sabse naya record pehle** hai. Naya record hamesha sabse aage rakha jaata hai. Kuch hataaya ya badla nahi jaata, aur do records ka `no` ek jaisa nahi hota. `no` se ye pata nahi chalta ki kaunsa record purana hai.

Naye records sirf do calls ke beech mein aa sakte hain. Export tumhari pehli call se shuru hota hai: jo records tab list mein hain wo copy mein aate hain, baad wale nahi. Copy ke har record ka `no` ek baar return karo, sabse naya pehle.

Function ke aas paas ka program server aur volunteers ban jaata hai, aur tumhara return kiya hua print karta hai. Zaroorat se zyada calls kar sakte ho, par 2000 se zyada nahi.
