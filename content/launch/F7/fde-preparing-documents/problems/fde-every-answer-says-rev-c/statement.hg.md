Manual ke pages se chhapa hua upar aur neeche ka hissa hatao.

Ek pump company ke manuals page by page text bane, har page apne "Service manual TR-20 Rev C" aur "Page 41" ke saath. Ab "TR-20 seal" ki search page 1, page 2, page 3 … lautati hai.

**`clean_pages(pages)` likho.** `pages` ek manual ke pages ki list hai, har page lines ki list.

- Page ka **kinaara** uski pehli do aur aakhri do lines hain. 4 ya kam lines wala page poora kinaara hai.
- Do lines **ek jaisi** hain agar digits (`0` se `9`) ke har jhund ki jagah ek `#` rakhne par wo barabar ho jaayein. Isliye "Page 9" aur "Page 10" ek jaisi hain.
- Kinaare ki line chhapa hua upar ya neeche tab hai jab us jaisi line **kam se kam 2 pages** ke aur **kam se kam ek tihai pages** ke kinaare mein ho. Page ek hi baar gina jaata hai, chahe usme aisi do lines hon.
- Ye lines **sirf kinaaron se** hatao. Page ke beech mein dohrayi gayi warning rehti hai.

**In lines ke bina pages usi kram mein return karo.** Jis page ki saari lines chali jaayein wo `[]` ban kar rehta hai, taaki page numbers sahi rahein.
