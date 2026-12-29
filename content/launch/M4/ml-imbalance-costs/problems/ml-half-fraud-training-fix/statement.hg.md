Transfers ko `K` kinds mein baantne wala model extra fraud rows wali table par train hua, isliye asli zindagi mein uske chances galat hain. Unhe theek karo.

Har kind ka share **training** table mein aur **asli zindagi** mein pata hai. Kind pata ho to transfer ka aisa dikhna kitna mumkin hai, ye dono jagah ek jaisa hai; sirf shares alag hain. Is rule se model ke chances se asli chances bilkul theek nikalte hain.

**Barabar** shares par trained model ke liye starter program sahi hai, jaise sample 1 mein. Doosre shares ke liye galat hai, jaise sample 2 mein, aur kabhi `nan` print hota hai.

**Galtiyan dhoondho aur `real_life_chances(chance, trained, real)` theek karo.** `chance` ka shape `(n, K)` hai: row $i$ mein transfer $i$ ke liye model ke har kind ke chances. `trained` aur `real` mein `K` shares hain. **Theek kiye chances return karo**, shape `(n, K)`, har row ka jod 1.

Zero ke do rules:

- Jis kind ka training share `0` hai uska theek chance `0` hai: model ne use kabhi dekha hi nahi.
- Agar isse kisi row mein kuch nahi bachta (har kind 0), to wo row `real` ki copy ban jaati hai.

Inputs mat badalna.
