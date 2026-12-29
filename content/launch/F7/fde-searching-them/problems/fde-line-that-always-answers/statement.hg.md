Wo score chuno jisse search ka result padh kar sunane layak hai, phir use nayi calls par lagao.

Helpline ki search hamesha koi circular deti hai, chahe koi bhi theek na ho: passport poochhne wale aadmi ko farm pond ke niyam sunaye gaye. Isliye operators ne kuch purani calls par nishaan lagaye.

**`answer_or_admit(marked, wrong_cost, miss_cost, asks, most)` likho.** `marked` `[score, good]` ke jodon ki list hai: us call ke sabse achhe circular ka score, aur wo sahi tha (`true`) ya nahi (`false`).

**Bar** ek score hai. Bar `b` ke saath helpline call ka jawab tabhi deti hai jab uska score **`b` ya zyada** ho. Marked calls par bar ki keemat:

- `wrong_cost` har us call ke liye jiska jawab diya gaya aur wo good **nahi** thi;
- `miss_cost` har us **good** call ke liye jiska jawab nahi diya gaya.

**Step 1.** Sabse kam keemat wala bar chuno. Candidates hain `marked` ke scores, aur `null` (`None`): kabhi jawab mat do. Keemat barabar ho to **ooncha** bar lo; `null` sabse ooncha gina jaata hai.

**Step 2.** Ye bar nayi calls par lagao. `asks` ka har item `[id, score]` ki list hai, yaani ek call par search ne kya diya, kisi khaas kram mein nahi. Reply un IDs ki list hai jinka score bar tak pahunchta hai, sabse bada score pehle, score barabar ho to chhoti ID pehle, zyada se zyada `most`. Wo khaali ho sakti hai; bar `null` ho to hamesha khaali hai.

**Ek dict return karo** jisme `bar`, `cost` (`marked` par is bar ki keemat) aur `replies` hon, `asks` ke har item ke liye ek list.
