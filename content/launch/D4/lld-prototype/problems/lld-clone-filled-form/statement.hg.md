**`Form` class likho**, taaki school ka form ek baar bhara jaaye aur phir har agle bachche ke liye clone ho.

Naya form bharna dheema hai, kyunki office ko school ka address dhoondhna padta hai. Clone ke paas address pehle se hai, isliye use office se poochhna nahi hai.

`Office` interface diya hua hai. Uska method `addressOf(school)` school ka address return karta hai. Program ginta hai ki use kitni baar call kiya gaya.

- `Form(office, school)` theek ek baar `office.addressOf(school)` call karta hai aur jawab rakh leta hai. Bachche ka naam `-` se aur grade `0` se shuru hota hai.
- `setName(name)` aur `setGrade(grade)` is form ka ek field badalte hain.
- `text()` chaar words return karta hai, beech mein ek space: name, grade, school, address.
- `clone()` ek **naya** form return karta hai jisme wahi chaar values hain jo is form mein abhi hain. Wo office ko call nahi karta.

`clone()` ke baad dono forms ka aapas mein koi rishta nahi: ek par badlaav doosre par kabhi nahi dikhta. Clone ka bhi clone ban sakta hai.

School apni jagah badal sakta hai. Form wahi address rakhta hai jisse wo bhara gaya tha, aur uske clone address form se lete hain.

Python mein methods ke naam `address_of`, `set_name` aur `set_grade` hain.
