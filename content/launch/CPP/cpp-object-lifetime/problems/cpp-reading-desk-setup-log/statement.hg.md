Ek library reading desks ko batch mein lagati hai. Har desk ke teen parts hain: chair, lamp aur book stand. Helper class `Part` likhi hui hai: `Part` banne par `in <label>` print hota hai, aur destroy hone par `out <label>`.

**Class `ReadingDesk` likho** jiska constructor `ReadingDesk(const string& id)` hai. Usmein teen `Part` members hain jinke labels `<id>.chair`, `<id>.lamp` aur `<id>.stand` hain.

- Naya desk pehle apni chair laata hai, phir lamp, phir stand. Teeno ke baad wo `open <id>` print karta hai.
- Hataya jaane wala desk pehle `close <id>` print karta hai, aur phir uske parts aane ke ulte order mein jaate hain.

Aas paas ka program ek batch ke saare desks ko local variables ki tarah saath zinda rakhta hai, aur batch khatam hone par unhe hata deta hai. Har batch ke baad wo `---` print karta hai.
