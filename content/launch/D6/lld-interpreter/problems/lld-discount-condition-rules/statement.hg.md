**Ek reader likho jo `total > 500 and member` jaisi line ko aise object mein badle jisse kisi bhi order ke baare mein poocha ja sake.**

Do types diye hue hain. `Order` ke paas `amount(name)` hai, jo poora number deta hai (kabhi set nahi hua to `0`), aur `has(mark)`, jo true ya false deta hai. `Condition` mein ek method hai, `holds(order)`, true ya false.

Ye classes likho. Reader ko chhodkar sab conditions hain:

- `Above(name, limit)`: sach hai jab amount `limit` se zyada ho.
- `Below(name, limit)`: sach hai jab amount `limit` se kam ho.
- `Marked(mark)`: sach hai jab order par wo mark ho.
- `Both(first, second)`: koi bhi do conditions leta hai aur sach hai jab dono sach hon. Pehle `first` se poochta hai. **Agar `first` sach nahi hai, to `second` se poocha nahi jaata.**
- `ConditionReader()` jisme `read(text)` hai: text ki condition return karta hai.

Text mein ek ya zyada hisse hote hain, beech mein ` and `. Hissa `name > number`, `name < number`, ya ek akela word hota hai, jo mark hai. Hisson se left se right poocha jaata hai. Har text sahi hota hai.

Ek condition se kai baar poocha ja sakta hai, aur beech mein order badal sakta hai. Har jawab us waqt ke order ka hota hai.

Tumhari classes ke aas paas ke program ki apni ek condition hai, `Every`. Wo use tumhare `Both` mein daalta hai aur ginta hai ki usse kitni baar poocha gaya.
