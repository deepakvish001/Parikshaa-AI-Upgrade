Nursery ek paudhe ka naam un `k` darj paudhon ke vote se rakhti hai jo usse sabse zyada milte hain. Kaunsa `k` achha hai? Nursery apne hi `n` darj paudhon ko jaanchti hai, jinki kism pata hai: baari baari se har paudha bahar nikaala jaata hai, aur **baaki** `n - 1` paudhe us par vote karte hain.

Paudhe $i$ aur number $k$ ke liye:

1. Baaki paudhon ko paudhe $i$ se unki Euclidean distance ke kram mein rakho. Do barabar door hon to **chhota row index** pehle aata hai.
2. Pehle $k$ mein se har ek apni kism ko ek vote deta hai. Sabse zyada vote wali kism guess hai. Kai kismon ke vote barabar hon to **sabse chhota kism number** jeetta hai.

$g_k(i)$ guess hai aur $c_i$ asli kism, to galtiyon ki ginti hai

$$E_k = \#\{i : g_k(i) \ne c_i\}$$

**`best_crowd(X, kind, C, K)` likho.** `X` shape `(n, d)` ka integer array hai, naap ke saath, aur `kind` length `n` ka integer array, values `0` se `C - 1` tak. 1 se `K` tak ka sabse achha `k` return karo, yaani sabse chhote $E_k$ wala (kai barabar hon to unmein **sabse chhota** `k`), aur length `K` ka array jisme $E_1, E_2, \ldots, E_K$ hain. Inputs ko mat badalna.

Do darj paudhon ke naap bilkul ek jaise ho sakte hain. Har `k` ke liye vote shuru se dobara ginna bahut dheema hai.
