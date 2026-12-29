Ek charity gaanv mein eye camp lagaati hai aur apni patient sheet opticians ki ek chain ko bhejti hai. Chaar volunteers ne type kiya, aur kisi ne kuch rows do baar paste kar di. Charity poochhti hai: "Kitni rows dobara paste hui, aur kitni mein wahi patient doosre tareeke se type hua?"

**`read_sheet(rows)` likho.** Row ek dict hai jisme `name` (text ya `None`), `phone` (text, number ya `None`) aur `camp` (text) hain. Rows ko kram se dekho aur har ek ko pehle ki **saari** rows se milao, un se bhi jo tumne nahi rakhi:

1. **Pasted**: teeno fields pehle ki kisi row jaise hain, theek waise hi likhe hue. Number `9820012345` aur text `"9820012345"` ek jaise likhe hue nahi hain.
2. **Cleaned**: pasted nahi hai, par cleaning ke baad teeno fields pehle ki kisi row jaise hain.
3. Baaki har row **kept** hai.

Cleaning aise hoti hai:

- `name` aur `camp`: chhote letters, kinaaron par space ya tab nahi, aur jahan kai space ya tab hon wahan ek space. `None` khaali text ban jaata hai.
- `phone`: sirf uske digits, aur un mein se **aakhri das**. Das se kam digits hon, ya `None` ho, to row mein phone nahi hai.

Cleaning ke baad jis row mein phone nahi hai ya name khaali hai, wo "cleaned" mein kabhi nahi ginti: ek gaanv ki do Sita Bai do alag patients ho sakti hain. Wo "pasted" ho sakti hai.

`{"pasted": …, "cleaned": …, "kept": […]}` return karo. `kept` mein row numbers kram se hain; pehli row 1 hai.
