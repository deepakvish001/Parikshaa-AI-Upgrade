Hospital ka dawaiyon wala fridge har ghante temperature likhta hai. Log mein `n` readings hain aur use **kabhi badalna nahi hai**. Nurse `q` baar hour `l` se hour `r` tak ki readings ke baare mein poochhti hai.

**Do functions likho.**

- `const int *warmest(const int *first, const int *last)` ko window ki pehli aur aakhri reading ke pointers milte hain, dono shaamil. Wo wahan ki sabse badi reading ka pointer return karta hai; ek se zyada baar ho to sabse pehli jagah ka.
- `void add_to(long long *const total, const int *value)` `*value` ko `*total` mein jodta hai.

Likha hua `main` aapka mila hua hour aur value, aur mili values ka chalta total print karta hai.
