**`read_sheet(rows)` likho**: patient sheet ki dohrayi hui rows gino aur batao ki kaunsi rows rakhni hain.

Ek charity ke volunteers ne eye camps mein sheet type ki. Kuch rows do baar paste hui, aur kuch patients doosre tareeke se dobara type hue.

Row ek dict hai jisme `name` (text ya `None`), `phone` (text, number ya `None`) aur `camp` (text) hain. Kram se chalo aur har row ko pehle ki **saari** rows se milao, un se bhi jo tumne nahi rakhi:

1. **Pasted**: teeno fields pehle ki kisi row jaise hain, theek waise hi likhe hue. Number `9820012345` aur text `"9820012345"` yahan same nahi hain.
2. **Cleaned**: pasted nahi hai, par cleaning ke baad teeno fields pehle ki kisi row jaise hain.
3. Baaki har row **kept** hai.

Cleaning:

- `name` aur `camp`: chhote letters, kinaaron par space ya tab nahi, kai space ya tab ki jagah ek space. `None` khaali text ban jaata hai.
- `phone`: sirf digits, aur un mein se **aakhri das**. Das se kam hon, ya `None` ho, to phone nahi hai.

Cleaning ke baad jis row mein phone nahi hai ya name khaali hai, wo kabhi "cleaned" nahi hai, par "pasted" ho sakti hai.

**`{"pasted": …, "cleaned": …, "kept": […]}` return karo**: do ginti, aur rakhi hui rows ke number, kram se. Pehli row 1 hai.
