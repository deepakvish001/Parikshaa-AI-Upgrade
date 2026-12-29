`strongest_tunes(S, k)` ko theek karo taaki wo symmetric table ke `k` sabse strong eigenvectors lautaye.

**Tune** matlab `S` ka eigenvector. Ye eigenvalue ke **size** se order me hain, sabse bada pehle; eigenvalue negative ho sakta hai. Har tune ke liye function lautata hai:

- `number`: eigenvalue, sign ke saath;
- `tune`: lambai 1 wala eigenvector; size me 0.001 se badi uski pehli entry positive hoti hai;
- `left`: ye tune aur isse pehle ki saari tunes nikaalne ke baad table ki saari entries ke squares ka jod.

Eigenvalues us order me $\lambda_1, \lambda_2, \dots$ hon to `j` tunes ke baad

$$\text{left}_j = \lambda_{j+1}^2 + \lambda_{j+2}^2 + \dots + \lambda_n^2$$

Program ek tune dhundta hai, use table se nikaalta hai aur phir dekhta hai. Par: pehla number aur tune hamesha sahi hote hain; doosre se aage zyadatar galat; `left` shuru se galat hai aur aksar badhta bhi hai; aur call ke baad caller ka `S` badal chuka hota hai.

**`strongest_tunes(S, k)` theek karo.** `S` `(n, n)` float array hai.

**`k` numbers, `(k, n)` table jisme har row ek tune ho, aur `left` ki `k` values return karo.**

- Helpers `loudest` aur `tidy` sahi hain.
- `S` badla to program `the inputs were changed` print karta hai.
- Kisi bhi tarike se theek karo, `np.linalg.eigh` bhi chalega.

Tests ka vaada: pehle `k` numbers me har ek size me pehle ka kam se kam 0.0005 guna hai, aur uske baad wala number uske size ka zyada se zyada 0.9 guna.
