Har subah ek gaon ka milk centre apni collection sheet dairy cooperative ko bhejta hai. Wo logon ke liye bani hai, program ke liye nahi: table ke upar title ki lines hain, andar khaali rows hain, aur neeche total aur signature.

```
Rampur Milk Centre
Morning, 12 Nov 2026
Member,Name,Litres
104,Asha,6.5
,,
117,Bhola Yadav,4

Total,,10.5
Checked by: Suresh
```

**`read_sheet(text)` likho.** Har member ki row ka ek dict return karo, sheet ke kram mein. Keys header row ke naam hain, values cells hain, string ki tarah.

- Line ko commas par cells mein kaato. Har cell ke kinaaron ke spaces hatao. Kisi cell ke andar comma nahi hota.
- Header wo pehli line hai jiska pehla cell theek `Member` ho. Zyadatar ye teesri line hoti hai, par kuch centres upar zyada lines likhte hain, kuch kam.
- Header ke neeche, jis line ke **saare** cells khaali hon use chhod do.
- Header ke neeche ki pehli line jiska pehla cell theek `Total` ho, table khatam karti hai. Us line se aage kuch bhi row nahi hai. Aisi line na ho to table file ke ant tak chalti hai.
- Row mein header se kam cells hon to jo cells nahi hain wo `""` hain. Kisi row mein zyada nahi hote.

Jis sheet mein header nahi, uske liye khaali list do.
