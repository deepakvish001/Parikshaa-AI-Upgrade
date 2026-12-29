Naapo ki step 4 ka helper kitni baar sahi hota hai, un questions par jinke jawab pata hain. **`score(golden, before, ask)` likho.**

Ye 7 me se step 6 hai. Meenal ne clerks ke asli questions likhe hain, aur ye ki sahi jawab me kya hona chahiye. Kuch par helper ko chup rehna chahiye, kyunki rules me jawab hai hi nahi. Model har baar ek hi baat nahi kehta, isliye ek kismat wala jawab kuch saabit nahi karta. Step 1 se 4 starter me ready hain; step 5 yahan nahi chahiye.

`ask(question)` helper ko ek baar chalata hai aur `{"status", "text", "sources"}` lautata hai; status `"ok"`, `"ask a person"` ya `"no source"` hai.

`golden` ka ek item ye hai:

- `id`, `kind` (jaise `"rule"` ya `"stand"`) aur `question`;
- `want`: phrases ke groups ki list, jaise `[["500"], ["fine", "penalty"]]`. **Har** group me se kam se kam **ek** phrase text me hona chahiye. Jab question ka jawab nahi dena hai tab ye `None` hai;
- `source`: sahi passages ki `id`. Inme se kam se kam ek jawab ke sources me honi chahiye.

Phrase text me tab hai jab wo wahan poore words ki tarah ho, chhote ya bade letters me: uske theek pehle ya theek baad na letter hai na digit. Yaani `50` `500 rupees` me nahi hai, par `fine` `The Fine: 500` me hai.

**Ek jawab** me inme se jo galti pehle fit ho wahi hoti hai, ya koi nahi:

1. `want` `None` hai: `"answered"` jab status `"ok"` ho. Baaki har status sahi hai.
2. Warna `"silent"` jab status `"ok"` na ho; `"words"` jab koi group poora na ho; `"source"` jab kisi sahi passage ka naam na ho.

`golden` par kram se chalo aur har question theek **3 baar lagataar** poochho. Question tabhi pass hai jab teeno jawab bina galti ke hon.

**Ek dict return karo**

- `kinds`: har kind se `[passed, all]` tak, questions ki ginti;
- `percent`: saare questions me se kitne pass hue, poore percent me, **neeche round** karke;
- `failed`: jo question pass nahi hua uski `id` se uske pehle galat jawab ki galti tak;
- `shaky`: wo `id` jinke teen me se ek ya do jawab galat hain;
- `worse`: wo `id` jo ab fail hain jabki `before[id]` `True` hai. `before` pichhle hafte ka result hai; ho sakta hai usme naye questions na hon aur hataye hue purane hon.
