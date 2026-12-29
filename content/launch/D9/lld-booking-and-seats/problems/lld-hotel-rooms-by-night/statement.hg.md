**`Hotel` class likho**, jo kamre type aur raat ke hisaab se bechta hai, jitne hain usse zyada kabhi nahi, aur guest ko dates badalne deta hai.

`Tariff` interface diya hua hai: `nightPrice(base, day)` us kamre ki raat `day` ka daam hai jiska base price `base` hai. Program ke paas apne tariff hain.

Stay `arrive leave` mein `arrive` se `leave - 1` tak ki raatein aati hain. Ek type ke kamre ek jaise hain aur unka number desk par hi milta hai, isliye bas har raat ki ginti maayne rakhti hai.

- `Hotel(tariff)`: bina kamron ka hotel.
- `addType(type, rooms, base)`: true deta hai, ya naam pehle se ho to false, aur kuch nahi badalta.
- `setTariff(tariff)`: ab se tay hone wale daam is tariff se aate hain.
- `free(type, arrive, leave)`: stay ki raaton mein khaali kamron ki sabse chhoti ginti; anjaan type ke liye `0`.
- `book(type, arrive, leave)`: booking ka number deta hai: 1, 2, 3, … Type anjaan ho ya koi raat bhari ho to `0` deta hai, aur tab koi number kharch nahi hota.
- `change(number, arrive, leave)`: booking ko usi type mein nayi dates par le jaata hai aur true deta hai. **Jo raatein uske paas pehle se hain wo uska raasta nahi rokti.** Koi doosri raat bhari ho to false deta hai, aur booking bilkul pehle jaisi rehti hai.
- `cancel(number)`: raatein wapas karta hai aur true deta hai.
- `prices(number)`: nayi list jisme har raat ka tay daam hai, dino ke kram mein. Anjaan ya cancel hui booking ke liye khaali.

`change` aur `cancel` anjaan ya cancel hui booking ke liye false dete hain.

**Daam tab tay hota hai jab raat booking mein aati hai.** Change ke baad jo raat purani aur nayi dono dates mein hai, uska daam wahi rehta hai. Baaki har raat ko abhi ke tariff ka daam milta hai, chahe wo booking ke paas pehle kabhi rahi ho.

Program `prices` se mili lists ko badalta hai. Booking par asar nahi padna chahiye.

Python mein methods ke naam `night_price`, `add_type` aur `set_tariff` hain.
