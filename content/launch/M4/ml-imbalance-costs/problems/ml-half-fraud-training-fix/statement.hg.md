Kochi ki ek wallet app transfers ko `K` kinds mein baant-ti hai: sahi, chori ka card, nakli dukaan, wagairah. Fraud rare hain, isliye training table mein extra fraud rows bhari gayi thi. Model ne wahi mix seekha, aur asli zindagi mein uske fraud chances bahut zyada nikalte hain.

Tumhe pata hai ki **training** table mein har kind ka share kitna tha aur **asli zindagi** mein kitna hai. Kind pata ho to koi transfer jaisa dikhta hai waisa dikhne ka chance dono jagah ek hi hai; sirf shares alag hain. Is niyam ke saath model ke chances se asli chances theek theek nikaale ja sakte hain.

Ek saathi ne starter wala program likha. **Barabar** shares par trained model ke liye uske numbers sahi the, jaise sample 1 mein. Doosre shares par trained model ke liye wo galat hain, jaise sample 2 mein, aur kabhi kabhi `nan` print hota hai.

**Galtiyan dhoondho aur `real_life_chances(chance, trained, real)` ko theek karo.** `chance` ka shape `(n, K)` hai: row $i$ mein transfer $i$ ke liye kinds ke model wale chances hain. `trained` aur `real` mein `K` shares hain. Theek kiye hue chances return karo, shape `(n, K)`, har row ka jod 1. Zero ke do niyam:

- Jis kind ka training share `0` hai uska theek kiya chance `0` hai: model ne use kabhi dekha hi nahi.
- Agar isse row mein kuch nahi bachta (row ka har kind 0 ho jaata hai), to model us transfer ke baare mein kuch nahi batata, aur uski row `real` ki copy ban jaati hai.

Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
