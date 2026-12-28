**Interviewer:** "Sadak ka camera jo bhi dekhta hai uske charon taraf box banata hai: gaay, auto, bus. Ek gaay ke liye wo aksar chaar box bana deta hai, lagbhag ek doosre ke upar. Mujhe har cheez ke liye ek box chahiye."

Har box ke corners `x1 y1 x2 y2` hain, ek **score** hai (camera kitna sure hai) aur ek **kind** hai (poora number). Do boxes ke liye `shared` wo area hai jo dono ke andar hai, aur `covered` wo area jo kam se kam ek ke andar hai. Unka overlap percent mein hai

$$\text{overlap} = 100 \cdot \frac{\text{shared}}{\text{covered}}$$

Jo boxes sirf chhoote hain, ya door hain, unka shared area 0 hai. Kaam aise karo:

1. Jis box ka score `floor` se **kam** hai, use phenk do.
2. Baaki boxes ko sabse bade score se sabse chhote tak dekho. Score barabar ho to chhota index pehle aata hai.
3. Box ko rakho, jab tak ki **usi kind** ke kisi pehle se **rakhe hue** box ke saath uska overlap `limit` se **zyada** na ho. Jo box rakha nahi gaya, wo kisi ko nahi hatata.
4. Agar saare kinds milakar `most` se zyada boxes rakhe gaye, to unmein se sirf pehle `most` bachte hain.

**`kept_boxes(boxes, scores, kinds, floor, limit, most)` likho.** `boxes` shape `(n, 4)` ka poore numbers ka array hai, `scores` aur `kinds` mein `n` values hain, `limit` percent ka poora number hai. Jo boxes bachte hain unke indices (ginti 0 se) return karo, usi kram mein jismein wo rakhe gaye. List khaali ho sakti hai. Inputs ko mat badalna.
