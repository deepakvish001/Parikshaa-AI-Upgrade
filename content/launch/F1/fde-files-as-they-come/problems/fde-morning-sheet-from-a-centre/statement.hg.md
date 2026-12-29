Aisi sheet se members ki rows padho jiski table ke upar title ki lines hain, aur neeche total aur signature.

Gaon ka milk centre har subah ye sheet dairy cooperative ko bhejta hai:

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

**`read_sheet(text)` likho.**

- Har line ko commas par cells mein kaato, aur har cell ke kinaaron ke spaces hatao. Kisi cell ke andar comma nahi hota.
- Header wo pehli line hai jiska pehla cell theek `Member` ho. Wo hamesha teesri line nahi hoti.
- Uske neeche, jis line ke **saare** cells khaali hon use chhod do.
- Header ke neeche ki pehli line jiska pehla cell theek `Total` ho, table khatam karti hai: wo aur uske baad ka kuch bhi row nahi hai. Aisi line na ho to file ke ant tak padho.
- Row mein header se kam cells hon to jo nahi hain wo `""` hain. Kisi row mein zyada nahi hote.

**Ek list return karo jisme har member ki row ka ek dict ho, sheet ke kram mein:** header ke naamon se cells tak, string ki tarah. Jis sheet mein header nahi, uske liye khaali list do.
