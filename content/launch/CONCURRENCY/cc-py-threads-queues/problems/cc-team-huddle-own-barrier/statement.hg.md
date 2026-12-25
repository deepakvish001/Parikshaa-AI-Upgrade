Khel se pehle players huddle banate hain. Huddle tabhi shuru hota hai jab `size` players aa jaayein, aur phir agla ban sakta hai. Har player ek thread hai.

**Class `Huddle` likho**, apna `threading.Barrier`. `Huddle(size, make_condition, on_full)` ko `make_condition()` milta hai, jo `threading.Condition()` jaisa object deta hai. Saara waiting isi se karo.

- `arrive()` tab tak wait karta hai jab tak current round mein `size` players na ho jaayein. Wo player ki us round mein jagah return karta hai: pehle aane wale ko 0, aakhri ko `size - 1`. Aakhri player `on_full()` ek baar call karta hai, round ka koi bhi nikalne se pehle.
- `abort()`: har waiting player ko `-1` milta hai. Huddle ab toota hua hai, aur `arrive()` turant `-1` deta hai.
- `reset()`: har waiting player ko `-1` milta hai, aur huddle phir se chalta hai, khaali round ke saath.

Khatam hue round ke players ke jaagne se pehle bhi naye players aa sakte hain.
