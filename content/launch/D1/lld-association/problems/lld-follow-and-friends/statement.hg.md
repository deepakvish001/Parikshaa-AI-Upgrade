**`Person` class likho**, jiske objects ek doosre ko follow karte hain. Follow ek taraf jaata hai; jo do log ek doosre ko follow karte hain wo friends hain.

`Person(name)` ke ye methods hain. Jo kuch badalte hain wo true return karte hain, ya false jab kuch nahi badalta.

- `name()`.
- `follow(other)`: false jab wahi insaan ho, jab `other` ko pehle se follow kar rahe ho, ya jab dono mein se ek ne doosre ko block kiya ho.
- `unfollow(other)`: false jab `other` ko follow nahi kar rahe.
- `block(other)`: dono ke beech ke follows **dono taraf se** khatam karta hai. Jab tak block hai, koi bhi doosre ko follow nahi kar sakta. False jab wahi insaan ho ya pehle se block ho.
- `unblock(other)`: sirf apna block hatata hai. Purane follows wapas nahi aate. False jab is insaan ne `other` ko block nahi kiya.
- `following()`: jinhe ye insaan follow karta hai, follow hone ke kram mein.
- `followers()`: jo is insaan ko follow karte hain, follow hone ke kram mein.
- `friends()`: `following()` ke wo log jo wapas follow karte hain, `following()` ke kram mein.
- `suggestions()`: har wo insaan jise is insaan ka kam se kam ek friend follow karta hai. Khud wo insaan, jinhe wo pehle se follow karta hai, aur jinke saath kisi bhi taraf se block hai, wo chhod diye jaate hain. Jise zyada friends follow karte hain wo pehle aata hai; barabar ho to naam alphabetical kram mein.

Chaaron lists mein `Person` objects hain. Dono log ek doosre ko block kar sakte hain; tab naye follow se pehle dono blocks hatne chahiye.
