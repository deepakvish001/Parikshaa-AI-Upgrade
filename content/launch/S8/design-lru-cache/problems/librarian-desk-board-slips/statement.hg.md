Fixed size ka cache design karo jo bhara hone par sabse purane use wali entry hataye.

Board par parchiyan lagti hain, har ek batati hai ki ek kitab kis shelf par hai. Sirf `capacity` parchiyon ki jagah hai.

- `lookUp(book)`: is kitab ke liye likhi shelf lautao, ya uski parchi na ho to `-1`.
- `write(book, shelf)`: kitab ki parchi pehle se hai to uski shelf badlo. Warna nayi parchi lagao. Board bhara ho to pehle wo parchi phenko jo **sabse lambe time se use nahi hui**.

Parchi **use** hoti hai jab wo lagayi jaati hai, jab uski shelf badalti hai, aur jab `lookUp` use dhoondh leta hai. `-1` lautane wala `lookUp` kuch use nahi karta.

**Class `BoardSlips` likho**, constructor `BoardSlips(capacity)` aur ye do methods ke saath, har ek O(1) average time me. Python aur C me method ke naam `look_up` aur `write` hain (C: `board_new`, `board_look_up`, `board_write`).
