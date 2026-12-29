Ek field par milaana eye camp wali charity ke liye kaafi nahi tha: camp ke ek volunteer ne 60 patients ke liye **apna hi** phone likh diya tha. Charity ke doctor points sujhate hain: jo field milta hai wo match ke paksh mein bolta hai, jo alag hai wo khilaaf. Saaf cases program jodta hai, shak wale insaan ke paas jaate hain.

**`score_patient(patient, shop, rules)` likho.** `patient` aur `shop` ka har customer ek dict hai jisme `id` aur clean kiye hue fields hain; jo value nahi hai wo `None` hai. `rules` mein hain:

- `points`: har milaane wale field ke liye ek jodi `[agree, differ]`, jaise `{"phone": [50, -10]}`;
- `common`: ek poora number, neeche dekho;
- `same_at` aur `ask_at`: do limits, `ask_at <= same_at`.

Customer ka score `points` ke fields ka jod hai:

- kisi bhi taraf value nahi hai: `0`;
- values alag hain: `differ`;
- values barabar hain: `agree`. Par agar `shop` mein `common` se **zyada** customers ke is field mein yahi value hai, to us se kuch saabit nahi hota: `0`.

Phir faisla karo:

- **theek ek** customer ke `same_at` ya zyada points hain: verdict `"same"` hai, aur `ids` mein us customer ki id;
- warna, kam se kam ek customer ke `ask_at` ya zyada points hain: `"ask"`, aur `ids` mein `ask_at` ya zyada wale **saare** customers, sabse bada score pehle, barabar score `shop` ke kram se;
- warna: `"new"`, aur `ids` khaali hai.

Ek dict return karo jisme `verdict`, `ids` aur `best` hon, yaani saare customers mein sabse bada score.
