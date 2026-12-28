Ek travel desk par ek language model form bharta hai: "search trains", "book", "pay". Model kabhi koi box bhool jaata hai, kabhi usme bekaar cheez likh deta hai. Koi bhi tool chalne se pehle desk ko batana hai ki bhare hue form mein kya galat hai.

`form` boxes ki list hai. Har box ek dict hai jisme chhah keys hain:

- `name`: box ka naam
- `type`: `int`, `number`, `text` ya `flag`
- `must`: `True` agar box bharna zaroori hai
- `low` aur `high`: sabse chhoti aur sabse badi allowed value, ye dono khud bhi allowed hain; `None` matlab us taraf koi limit nahi
- `words`: allowed texts ki list, ya `None` agar koi bhi text chalega

`call` ek dict hai, box ke naam se value tak. Form ke har box ko **zyada se zyada ek** fault milta hai, jo pehle fit ho:

1. `missing`: box bharna zaroori hai aur uska naam `call` mein nahi hai. Jo box zaroori nahi, wo gayab ho sakta hai.
2. `type`: value ka type galat hai. `int` poora number hai jo bina decimal point ke likha ho, isliye `3.0` galat hai. `number` poora ya decimal number hai. `text` string hai. `flag` `True` ya `False` hai, aur ye dono numbers **nahi** hain. `None` kisi type mein fit nahi hota.
3. `range`: number `low` se kam ya `high` se zyada hai.
4. `word`: text `words` mein nahi hai. Capital letters ka farq padta hai.

`call` ka jo naam form mein nahi hai, use `unknown` fault milta hai.

**`check_form(form, call)` likho.** Pairs `(name, fault)` ki list return karo: pehle form ke boxes form ke kram mein, phir unknown naam `call` ke kram mein. Sahi form par khaali list aati hai.
