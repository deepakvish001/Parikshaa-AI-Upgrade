"Ek aadmi ne passport ke baare mein poocha, aur humne use farm pond ke niyam padh kar sunaye." Helpline ki search hamesha apna sabse achha circular deti hai, chahe koi bhi theek na ho. Use ye kehna aana chahiye: yahan kuch bhi kaafi achha nahi hai. Par kis score se circular kaafi achha hai? Kisi ko nahi pata, isliye operators ne pichhle mahine ki kuch calls par nishaan lagaye.

`marked` `[score, good]` ke jodon ki list hai: us call ke sabse achhe circular ka score, aur wo sahi tha (`true`) ya nahi (`false`). **Bar** ek score hai: bar `b` ke saath helpline call ka jawab tab deti hai jab uska score **`b` ya zyada** ho, warna kehti hai ki kuch nahi mila. Marked calls par bar ki keemat:

- `wrong_cost` har us call ke liye jiska jawab diya gaya aur wo good **nahi** thi;
- `miss_cost` har us **good** call ke liye jiska jawab nahi diya gaya.

**`answer_or_admit(marked, wrong_cost, miss_cost, asks, most)` likho.** Sabse kam keemat wala bar chuno. Candidates hain `marked` ke scores, aur `null` (`None`): kabhi jawab mat do. Keemat barabar ho to **ooncha** bar lo; `null` sabse ooncha gina jaata hai.

Phir ye bar nayi calls par lagao. `asks` ka har item `[id, score]` ki list hai, yaani ek call par search ne kya diya, kisi khaas kram mein nahi. Reply un IDs ki list hai jinka score bar tak pahunchta hai, sabse bada score pehle, score barabar ho to chhoti ID pehle, zyada se zyada `most`. Khaali reply ka matlab "kuch bhi kaafi achha nahi". Bar `null` ho to har reply khaali hai.

Ek dict return karo jisme `bar`, `cost` (`marked` par is bar ki keemat) aur `replies` hon, `asks` ke har item ke liye ek list. Function ke aas paas ka program cases padhta hai aur tumhara dict print karta hai.
