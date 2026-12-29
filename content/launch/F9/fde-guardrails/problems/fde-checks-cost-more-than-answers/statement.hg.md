Health insurance company ki chat ke jawab dene se pehle message kai checks se guzarta hai: ek word list, medical salah ke liye ek chhota model, chhupe hukum ke liye ek bada model. Ye **ek ke baad ek** chalte hain. Jaise hi ek check message rok de, baaki nahi chalte aur unka kuch nahi lagta. Is mahine checks jawabon se mehnge pade, aur unke kram ke baare mein kisi ne kabhi socha hi nahi.

Tumhare paas kal ke messages ka ek sample hai. Har message par kisi ne **saare** checks chalaye aur likha ki unme se kaunse use rokenge. Rukne wale messages har kram mein wahi rehte hain. Sirf bill badalta hai.

**`best_order(checks, sample)` likho.**

- `checks` dicts ki list hai: `name`, `paise` (ek message par chalane ka daam) aur `after`: us check ka naam jise kram mein **kahin pehle** hona zaroori hai, ya `None`. (Bada model doosri company ka hai, isliye wo personal details dhoondhne wale check ke baad aata hai.) Ye shartein kabhi gol chakkar nahi banati.
- `sample` ek list hai, har message ke liye ek entry: un checks ke naamon ki list jo use rokenge. Jis message ko kuch nahi rokta, uski list khaali hai.

Message har us check ka daam deta hai jis tak wo pahunchta hai, rokne wale ka bhi. Saare check naamon ka wo kram return karo jo poore sample ke liye sabse sasta ho. Kai kram barabar ke hon to wo return karo jo naamon ki lists milane par pehle aata hai (Python ka strings ki lists par `<`).

Ek check akela kitna rokta hai, us hisse par bharosa mat karo: do checks aksar **wahi** messages rokte hain.
