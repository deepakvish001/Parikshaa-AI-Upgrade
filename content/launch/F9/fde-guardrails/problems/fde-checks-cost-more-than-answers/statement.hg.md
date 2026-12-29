Guard checks ka wo kram dhoondho jo chat messages ke ek sample ke liye sabse sasta ho.

Ek health insurance company har message par kai checks chalati hai, **ek ke baad ek**. Jaise hi ek check message rok de, baaki nahi chalte aur unka kuch nahi lagta. Is mahine checks jawabon se mehnge pade.

**`best_order(checks, sample)` likho.**

- `checks`: dicts ki list: `name`, `paise` (ek message par chalane ka daam) aur `after`: us check ka naam jo kram mein **kahin pehle** hona chahiye, ya `None`. Ye shartein kabhi gol chakkar nahi banati.
- `sample`: har message ke liye un **saare** checks ke naamon ki list jo use rokenge, khaali jab kuch nahi rokta.

Message har us check ka daam deta hai jis tak wo pahunchta hai, rokne wale ka bhi. Har kram mein wahi messages rukte hain; sirf bill badalta hai.

Ek check akela kitna rokta hai, us hisse par bharosa mat karo: do checks aksar **wahi** messages rokte hain.

**Saare check naamon ka wo kram return karo** jo poore sample ke liye sabse sasta ho. Kai barabar ke hon to wo jo naamon ki lists milane par pehle aata hai (Python ka strings ki lists par `<`).
