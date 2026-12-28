Ek studio mein `n` microphones hain. Symmetric table `S` batati hai ki har do microphones kitni zor se ek hi cheez sunte hain. Sound engineer ko uski `k` sabse strong **dhunein** (tunes) chahiye: `S` ke eigenvectors, unke eigenvalue ki **size** ke kram mein, sabse bada pehle. Eigenvalue negative ho sakta hai.

Har tune ke liye program return karta hai

- `number`: eigenvalue, apne sign ke saath
- `tune`: length 1 wala eigenvector. Uski pehli entry jo size mein 0.001 se badi hai, positive hai
- `left`: ye tune aur isse pehle ki saari tunes nikaalne par table ka kitna bacha. Yaani jo bacha uski saari entries ke squares ka sum

Agar eigenvalues us kram mein $\lambda_1, \lambda_2, \dots$ hain, to `j` tunes ke baad

$$\text{left}_j = \lambda_{j+1}^2 + \lambda_{j+2}^2 + \dots + \lambda_n^2$$

Program ek tune dhoondhta hai, use table se nikaalta hai aur phir dhoondhta hai. Wo taiyaar hai, par engineer use wapas bhejta hai:

- "Pehla number aur pehli tune har baar sahi hain."
- "Doosri se aage wo zyadatar galat hain, aur `left` shuru se hi galat hai. Aksar wo badh bhi jaata hai."
- "Call ke baad meri apni table `S` waisi nahi rehti."

**`strongest_tunes(S, k)` ko theek karo.** `S` ek `(n, n)` float array hai. `k` numbers return karo, ek `(k, n)` table jiski har row mein ek tune ho, aur `left` ki `k` values. Uske upar ke do helpers, `loudest` aur `tidy`, sahi hain. `S` badal gaya to program `the inputs were changed` print karta hai. Kaise theek karna hai ye tum par hai: `np.linalg.eigh` jaisi taiyaar call bhi chalegi.

Tests ka vaada: pehle `k` numbers mein se har ek size mein pehle number ka kam se kam 0.0005 guna hai, aur uske baad wala number size mein uska zyada se zyada 0.9 guna hai.
