Haar banane wala ek karkhana making charge teen tarah se likhta hai: gram par, piece par, ya bilkul nahi, jab maalik ne phone par ek rate tay kar liya ho. Seedha "ye column us field mein" isse nahi keh sakta. Customer ka staff aise rules likhna chahta hai: "`Basis` agar `gm` hai to `Rate` lo; kuch na likha ho to 450 lo".

**`map_row(mapping, row)` likho.** `mapping` fields ki list hai, har ek dict hai jisme `to`, ek list `choices`, aur kabhi `default` hai. Choice mein ya to `take` hai, column ka naam, ya `value`, ek tay value. Usme `when` bhi ho sakta hai, conditions ki list. `row` ek dict hai, column se cell tak, aur cell text hai ya `null`. Column na hona, `null` aur sirf spaces wala cell, teeno **khaali** hain; baaki har cell siron ke spaces ke bina padha jaata hai.

Condition ek `column` ka naam leti hai aur usme ek test hota hai:

- `{"column": c, "is": [texts]}`: cell in texts mein se kisi ek ke barabar hai, aur chhote bade letters se fark nahi padta. Khaali cell kabhi barabar nahi hota.
- `{"column": c, "filled": true}` ya `false`: cell bhara hai, ya khaali hai.

Har field ke liye:

1. **Pehli** choice jiski **saari** conditions sahi hon, wahi li jaati hai. Bina `when` ki choice hamesha sahi hai.
2. Wo apni `value` deti hai, ya apne column ka cell.
3. Koi choice sahi na ho, ya liya hua cell khaali ho, to field ko uska `default` milta hai. Baad ki choices **nahi** aazmaate: khaali rate kisi doosri tarah ka rate nahi banna chahiye.
4. Field mein `default` na ho to wo record mein hota hi nahi. `default` ka `0`, `""`, `false` ya `null` hona bhi baaki jaisa hi default hai.

Ek dict return karo jisme `record`, `defaulted` (jin fields ko default mila) aur `unfilled` (jo fields chhoot gaye) hon, dono lists mapping ke kram mein.
