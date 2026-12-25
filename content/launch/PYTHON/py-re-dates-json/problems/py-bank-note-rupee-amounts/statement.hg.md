Bank counter par teller har customer ke liye ek chhota note type karta hai. Note mein **amount** aise likha jaata hai: `Rs`, phir **zyada se zyada ek** space, phir ek ya zyada digits, jaise `Rs500` ya `Rs 20`.

Amount ke `Rs` ke theek pehle koi letter ya digit nahi hona chahiye, isliye `Hrs5` aur `2Rs5` mein koi amount nahi hai.

**Function `read_note(note)` likho.** Wo teen integers ka tuple return karta hai:

1. note mein kitne amounts hain,
2. unka sum,
3. note mein wo index (0 se gino) jahan **pehle** amount ka `R` hai, ya koi na ho to `-1`.

Function ke aas paas ka program notes padhta hai aur teeno numbers print karta hai.
