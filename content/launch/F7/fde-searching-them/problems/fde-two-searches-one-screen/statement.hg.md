Helpline ke paas ab do searches hain: ek words se, ek matlab se. Har ek wo dekhti hai jo doosri se chhoot jaata hai, par operator ki screen ek hi hai. Pehli koshish mein dono scores jod diye gaye, aur screen poore din galat rahi: ek engine 400 tak points deta hai, aur doosra **distance** deta hai, jisme chhota number behtar hai.

Isliye dono lists ki sirf **jagah** kaam mein aati hai. Engine ek dict hai:

- `name`;
- `better`: `"high"` jab bada number behtar ho, `"low"` jab chhota behtar ho;
- `rows`: `[part, number]` ke jode, kisi khaas kram mein nahi, ya `null` (`None`) jab engine ne time par jawab nahi diya. Part circular ka ek tukda hai: `PEN/14#3` circular `PEN/14` ka tukda 3 hai.

**`join(engines, k)` likho.** Har us engine ke liye jisne jawab diya:

1. uski rows sort karo, sabse achha number pehle; number barabar ho to chhota **circular** (text ki tarah) pehle;
2. har circular ki sirf pehli row rakho. Baad wali hat jaati hain aur unke peeche wali rows **upar aati hain**;
3. jagah `p` (1 se gini) wale circular ko `1000000 // (60 + p)` points milte hain.

Saare engines se mile points jud jaate hain. Ek dict return karo jisme `hits` ho, `k` sabse achhe circulars `[circular, points]` ke jodon mein, sabse zyada points pehle aur points barabar hon to chhota circular pehle; aur `down`, jin engines ne jawab nahi diya unke naam, diye hue kram mein.

Jis engine ne jawab diya par koi row nahi mili, wo down nahi hai. Function ke aas paas ka program cases padhta hai aur tumhara dict print karta hai.
