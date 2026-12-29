Tool chalne se pehle batao ki model ke bhare tool call form ("search trains", "book", "pay") me kya galat hai.

`form` boxes ki list hai. Har box chhe keys wali dict hai:

- `name`: box ka naam
- `type`: `int`, `number`, `text` ya `flag`
- `must`: `True` agar box bharna zaroori hai
- `low` aur `high`: sabse chhoti aur sabse badi allowed value, dono khud bhi allowed; `None` yaani us taraf koi limit nahi
- `words`: allowed texts ki list, ya `None` agar koi bhi text chalega

`call` box names se values ki dict hai. Form ke har box ko **zyada se zyada ek** fault milta hai, jo pehle fit ho:

1. `missing`: box bharna zaroori hai aur uska naam `call` me nahi. Jo box zaroori nahi wo gayab ho sakta hai.
2. `type`: value ka type galat. `int` bina decimal point ka whole number hai, to `3.0` galat. `number` whole ya decimal number. `text` string. `flag` `True` ya `False`, aur ye dono numbers **nahi** hain. `None` kisi type me fit nahi.
3. `range`: number `low` se neeche ya `high` se upar.
4. `word`: text `words` me nahi. Capital letters matter karte hain.

`call` ka wo naam jo form me nahi, `unknown` fault paata hai.

**`check_form(form, call)` likho.** Pairs `(name, fault)` ki list return karo: pehle form ke boxes form ke order me, phir unknown naam `call` ke order me. Sahi form khaali list deta hai.
