Ek pump company ke manuals page by page text mein badle gaye. Har page apna chhapa hua upar aur neeche ka hissa saath laaya: "Service manual TR-20 Rev C" aur "Page 41". Ab "TR-20 seal" ki search page 1, page 2, page 3 … lautati hai, kyunki "TR-20" har page par likha hai. Jo vaakya do pages par jaate hain unke beech mein page number aa jaata hai.

**`clean_pages(pages)` likho.** `pages` ek manual ke pages ki list hai, har page lines ki list. Pages usi kram mein lautao, chhape hue upar neeche ke bina.

- Page ka **kinaara** uski pehli do lines aur aakhri do lines hain. 4 ya kam lines wala page poora kinaara hai.
- Do lines **ek jaisi** hain agar digits (`0` se `9`) ke har jhund ki jagah ek `#` rakhne par wo barabar ho jaayein. Isliye "Page 9" aur "Page 10" ek jaisi hain.
- Kitaab ke baayein aur daayein pages ka upar ka hissa aksar alag hota hai. Isliye kinaare ki line chhapa hua upar ya neeche tab hai jab us jaisi line **kam se kam 2 pages** ke aur manual ke **kam se kam ek tihai pages** ke kinaare mein ho. Page ek hi baar gina jaata hai, chahe usme aisi do lines hon.
- Ye lines **sirf kinaaron se** hatao. Page ke beech ki warning rehti hai, chahe kitni baar dohrayi gayi ho.

Page ki saari lines ja sakti hain. Tab bhi wo list mein `[]` ban kar rehta hai, taaki page numbers sahi rahein.
