Pata karo ki ek baar button dabane par courier tak kitni calls pahunchti hain, jab raaste ka har program khud retry karta hai.

Khilaune ki dukaan ke clerk ne "Book pickup" ek baar dabaya, aur courier ne sattais calls gini, zyada tab jab counter "failed" bol chuka tha. Yahan courier **kabhi jawab nahi deta**.

**`one_press(layers)` likho.** `layers` mein counter se lekar courier se pehle wale aakhri program tak ki list hai, har ek ke saath `name`, `tries`, `timeout` aur `wait` seconds mein. Second 0 par button pehli layer ko shuru karta hai. Har layer aise kaam karti hai:

1. Call aate hi wo neeche wale ko call karti hai (aakhri layer courier ko).
2. Wo call tab khatam hoti hai jab neeche wala program "failed" kahe, ya `timeout` second baad, jo pehle ho. Courier ko ki gayi call hamesha aakhri layer ke `timeout` par khatam hoti hai.
3. Call khatam hone ke baad layer `wait` second rukti hai aur phir call karti hai, jab tak `tries` calls na ho jaayein.
4. Aakhri call khatam hote hi wo upar wale ko turant "failed" kehti hai, bina ek aur wait ke.

Program ko **pata nahi chalta ki upar wala haar maan chuka hai**. Wo apni saari tries poori karta hai, chahe upar wala use phir se call kar chuka ho; tab dono runs saath chalte hain.

**Ek dict return karo:**

- `"calls"`: courier tak kul kitni calls pahunchti hain;
- `"failed_at"`: kis second par counter (pehli layer) "failed" kehta hai;
- `"late"`: courier ko kitni calls us second par ya baad mein shuru hoti hain;
- `"most_open"`: courier ke paas ek saath zyada se zyada kitni calls khuli hoti hain. Jo call usi second mein khatam ho jab doosri shuru ho, wo uske saath khuli nahi gini jaati.
