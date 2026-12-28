Ek concert mein stage par `n` microphones hain, kuch to bas ek ungli ki doori par. Table `A` ke column $j$ mein microphone $j$ ke `m` samples hain, aur `y` mein ek bahut achhi recording ke `m` samples. Studio ko **mix** chahiye: wo weights $x$ jinse $y - A x$ ke squares ka sum sabse chhota ho.

Studio ka purana program pehle table ko khud se multiply karta hai, $A^\top A$, aur weights usse nikalta hai. Jab do microphones lagbhag ek jaisa sunte hain, to uske weights chauthe digit se galat hote hain, kabhi pehle digit se hi. Phir bhi table mein khud achhe jawab ke liye kaafi digits hain.

**`best_mix(A, y)` likho.** `A` ek `(m, n)` float array hai jisme `m ≥ n`, `y` mein `m` numbers hain. Teen cheezein return karo:

- `x`: sabse achhe mix ke `n` weights
- `fresh`: `n` numbers; `fresh[j]` column $j$ ke us hisse ki length hai jo usse **pehle** ke columns ka koi mix nahi bana sakta. Pehle column ke liye ye uski apni length hai. Ye sab positive hain.
- `left`: $y - A x$ ki length, ek number

$$\text{length}(w) = \sqrt{w_1^2 + w_2^2 + \dots + w_m^2}$$

Har `fresh[j]` apne column ki length ka kam se kam $10^{-7}$ guna hai, isliye sabse achha mix hamesha ek hi hota hai. Jo program dhyaan se seedha `A` par kaam kare, wo har test mein tolerance ke kaafi andar rehta hai.

NumPy ke ready functions jo seedha `A` par kaam karte hain, jaise `np.linalg.lstsq`, allowed hain aur kaafi sahi hain. Steps khud banaoge to zyada seekhoge.
