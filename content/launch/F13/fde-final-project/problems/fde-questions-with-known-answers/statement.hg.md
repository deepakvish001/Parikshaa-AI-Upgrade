Cycle stands wali company ka 7 mein se step 6. Step 4 ka helper achchha sunaai deta hai, par Meenal poochhti hai ki wo kitni baar sahi hota hai. Usne clerks ke asli sawaal likhe hain, aur ye ki sahi jawab mein kya hona chahiye. Kuch ka jawab rules mein hai hi nahi: wahan helper ko chup rehna chahiye. Model har baar ek hi baat nahi kehta, isliye ek kismat wala jawab kuch saabit nahi karta.

Step 1 se 4 starter mein ready hain, aur program unse helper banata hai; step 5 yahan nahi chahiye. **`score(golden, before, ask)` likho.**

`ask(question)` step 4 ke ready helper ko ek baar chalata hai aur `{"status", "text", "sources"}` lautata hai; status `"ok"`, `"ask a person"` ya `"no source"` hai. `golden` ka ek item ye hai:

- `id`, `kind` (jaise `"rule"` ya `"stand"`) aur `question`;
- `want`: phrases ke groups ki list, jaise `[["500"], ["fine", "penalty"]]`. **Har** group mein se kam se kam **ek** phrase text mein hona chahiye. Jab question ka jawab nahi dena hai tab ye `None` hai;
- `source`: sahi passages ki `id`. Inmein se kam se kam ek jawab ke sources mein honi chahiye.

Phrase text mein tab hai jab wo wahan poore words ki tarah ho, chhote ya bade letters mein: uske theek pehle ya theek baad na letter hai na digit. Yaani `50` `500 rupees` mein nahi hai, par `fine` `The Fine: 500` mein hai.

**Ek jawab** mein inmein se jo galti pehle fit ho wahi hoti hai, ya koi nahi:

- `want` `None` hai: `"answered"` jab status `"ok"` ho. Baaki har status sahi hai.
- warna `"silent"` jab status `"ok"` na ho; `"words"` jab koi group poora na ho; `"source"` jab kisi sahi passage ka naam na ho.

`golden` par kram se chalo aur har question theek **3 baar lagataar** poochho. Question tabhi pass hai jab teeno jawab bina galti ke hon. Return karo:

- `kinds`: har kind se `[passed, all]` tak, questions ki ginti;
- `percent`: saare questions mein se kitne pass hue, poore percent mein, **neeche round** karke;
- `failed`: jo question pass nahi hua uski `id` se uske pehle galat jawab ki galti tak;
- `shaky`: wo `id` jinke teen mein se ek ya do jawab galat hain;
- `worse`: wo `id` jo ab fail hain jabki `before[id]` `True` hai. `before` pichhle hafte ka result hai; usmein naye questions na hon aur hataye hue purane hon, ye ho sakta hai.
