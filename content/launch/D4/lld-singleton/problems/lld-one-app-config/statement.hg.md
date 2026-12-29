**`AppConfig` class likho, jiska poore app mein theek ek hi object ho**, taaki har desk ko wahi settings dikhein.

- `AppConfig.getInstance()` ek static method hai. Ye wahi ek config object return karta hai. Pehli call use banati hai, bina kisi setting ke. **Baad ki har call wahi same object return karti hai**, uski settings ko chhede bina.
- `set(key, value)` ek setting rakhta hai. Key ki value pehle se ho to nayi value uski jagah le leti hai.
- `get(key)` key ki value return karta hai, ya `none` word jab key kabhi set nahi hui.
- `count()` batata hai kitni alag keys ki value hai.

Keys aur values words hain.

Tumhari class ke aas paas ke program mein kai desk hain. Desk pehli baar istemal hone par ek baar `getInstance()` call karta hai aur jo object mila use rakh leta hai. Isliye ek desk par ki gayi setting har doosre desk par dikhni chahiye, un par bhi jinhone bahut pehle maanga tha. Program ye bhi dekhta hai ki do desk ke paas sach mein ek hi object hai, do ek jaise dikhne wale object nahi.

Program constructor kabhi call nahi karta. Jahan tumhari language mein ho sake, use private banao.

Python mein static method ka naam `get_instance` hai.
