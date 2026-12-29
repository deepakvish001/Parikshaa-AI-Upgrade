**`score_patient(patient, shop, rules)` likho**: shop ke har customer ko points do ki wo patient se kitna milta hai, aur faisla karo: same, ask ya new.

Eye camp wali charity ke liye ek field kaafi nahi tha: ek volunteer ne 60 patients ke liye **apna hi** phone likh diya tha. Saaf cases program jodta hai, shak wale insaan dekhta hai.

`patient` aur `shop` ka har customer ek dict hai jisme `id` aur clean kiye hue fields hain; jo value nahi hai wo `None` hai. `rules` mein hain:

- `points`: har milaane wale field ke liye ek jodi `[agree, differ]`, jaise `{"phone": [50, -10]}`;
- `common`: ek poora number, neeche kaam aata hai;
- `same_at` aur `ask_at`: do limits, `ask_at <= same_at`.

Customer ka score `points` ke fields ka jod hai:

- kisi bhi taraf value nahi hai: `0`;
- values alag hain: `differ`;
- values barabar hain: `agree`. Par agar `shop` mein `common` se **zyada** customers ke is field mein yahi value hai, to us se kuch saabit nahi hota: `0`.

Phir faisla karo:

1. **Theek ek** customer ke `same_at` ya zyada points hain: `"same"`, aur `ids` mein wahi ek id.
2. Warna kam se kam ek ke `ask_at` ya zyada hain: `"ask"`, aur `ids` mein aise **saare**, sabse bada score pehle, barabar score `shop` ke kram se.
3. Warna `"new"`, aur `ids` khaali.

`verdict`, `ids` aur `best` (saare customers mein sabse bada score) wala **dict return karo**.
