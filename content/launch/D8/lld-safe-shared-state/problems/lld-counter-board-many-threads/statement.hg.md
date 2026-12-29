**`CounterBoard` class likho**: ek board jisme kai naam wale counters hain, aur kai threads unhe ek saath padhte aur badalte hain.

`Rule` interface diya hua hai. Uska method `next(now)` counter ki value leta hai aur nayi value batata hai. `0` se neeche ka jawab matlab "mana hai".

- `CounterBoard(List<String> names)`: har naam ka ek counter, sab `0` par. Program apni list baad mein badalta hai; board par asar nahi hona chahiye.
- `long value(String name)`: counter ki value.
- `long change(String name, Rule rule)`: rule se ek baar poochta hai aur uska jawab rakh leta hai. Nayi value return karta hai. Rule mana kare to counter waisa hi rehta hai aur `change` `-1` deta hai.
- `long take(String name)`: value return karta hai aur counter ko `0` kar deta hai, ek hi step mein.

Jo naam board par nahi hai, uske liye har method `-1` deta hai, aur rule se poocha nahi jaata.

Kai threads ke saath ye sach rehna chahiye:

- `change` ne rule ko value dikhayi, tab se jawab store hone tak koi doosra thread **usi** counter ko na badle, na take kare.
- `change` apne rule se **theek ek baar** poochta hai, threads takrayein tab bhi.
- **Alag** counters ke do change kabhi ek doosre ka wait nahi karte. Program ke rules slow hain, aur wo ye check karta hai.

Do barabar naam do alag `String` objects ho sakte hain.
