Meena library ke desk par kaam karti hai. Bade register tak baar baar na jaana pade, isliye wo ek chhote board par parchiyan lagati hai. Har parchi batati hai ki ek book kis shelf par hai. Board par sirf `capacity` parchiyon ki jagah hai.

- `lookUp(book)`: is book ke liye likhi shelf lautao, ya board par uski parchi na ho to `-1`.
- `write(book, shelf)`: agar book ki parchi pehle se hai to uski shelf badlo. Warna nayi parchi lagao. Board bhara ho to pehle wo parchi phenko jo **sabse lambe time se use nahi hui**.

Parchi **use** hoti hai jab wo lagayi jaati hai, jab uski shelf badalti hai, aur jab `lookUp` use dhoondh leta hai. Jo `lookUp` `-1` lautata hai, wo kuch use nahi karta.

**Class `BoardSlips` likho**, constructor `BoardSlips(capacity)` aur ye do methods ke saath, har ek O(1) average time me. Python aur C me method ke naam `look_up` aur `write` hain (C: `board_new`, `board_look_up`, `board_write`).
