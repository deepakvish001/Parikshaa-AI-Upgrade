Kai search engines ke results ko ek list mein milao, unki lists ki sirf **jagah** dekh kar.

Helpline ke paas ek search words se hai aur ek matlab se, par screen ek hi hai. Dono scores jodna galat nikla: ek engine 400 tak points deta hai, aur doosra **distance**, jisme chhota behtar hai.

**`join(engines, k)` likho.** Engine ek dict hai:

- `name`;
- `better`: `"high"` jab bada number behtar ho, `"low"` jab chhota behtar ho;
- `rows`: `[part, number]` ke jode, kisi khaas kram mein nahi, ya `null` (`None`) jab engine ne time par jawab nahi diya. Part circular ka ek tukda hai: `PEN/14#3` circular `PEN/14` ka tukda 3 hai.

Har us engine ke liye jisne jawab diya:

1. Uski rows sort karo, sabse achha number pehle; number barabar ho to chhota **circular** (text ki tarah) pehle.
2. Har circular ki sirf pehli row rakho. Hati hui rows ke peeche wali **upar aati hain**.
3. Jagah `p` (1 se gini) wale circular ko `1000000 // (60 + p)` points milte hain.

Saare engines se mile points jud jaate hain.

**Ek dict return karo jisme:**

- `hits`: `k` sabse achhe circulars `[circular, points]` ke jodon mein, sabse zyada points pehle, points barabar hon to chhota circular pehle;
- `down`: jin engines ne jawab nahi diya unke naam, diye hue kram mein. Jis engine ne jawab diya par koi row nahi mili, wo down nahi hai.
