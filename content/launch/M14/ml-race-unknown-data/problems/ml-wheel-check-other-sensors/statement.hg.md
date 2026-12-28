Railway line ke paas ek sensor box khada hai. Jab bhi koi pahiya guzarta hai, wo `d` readings likhta hai: kampan, awaaz, garmi waghera. Ek box, number `0`, ke liye workshop ne baad mein har pahiya kholkar likha ki usme **flat spot** tha (`1`) ya nahi (`0`). Ab `g` aur boxes, number `1` se `g`, doosri jagahon par khade hain. **In doosre boxes se guzarne wale pahiyon ke liye batao ki kinme flat spot hai.** Unme se koi kisi ne nahi khola. Tareeka tum khud banaoge.

Engineers ye jaante hain:

- Saare boxes ek hi model ke hain aur wahi cheezein usi kram mein naapte hain, par har ek haath se lagaya gaya. **Har column mein har box ka apna zero point aur apna scale hai**, aur kisi ne note nahi kiya. 300 ki reading ek box par zyada ho sakti hai aur agle par kam.
- Har jagah wahi trains guzarti hain: har box par, box `0` par bhi, **aadhe pahiyon mein flat spot hai**, aur pahiye ek hi tarah behave karte hain.
- Ek pahiye ki readings aapas mein judi hain. Koi akela column faisla nahi karta; dono tarah ke pahiye is mein alag hain ki columns ek doosre ke saamne kaise khade hain.
- Kuch lines par electronics kabhi kabhi ek column mein **jangli value** likh deta hai, baaki se hazaaron door, jabki us pahiye ke doosre columns theek hote hain.
- Box `0` par train kiya program wahan 100 mein se 95 pahiyon par sahi tha. Doosre boxes par wo sikka uchhaalne se mushkil se behtar nikla.

Score ek test file ke saare cases ke, doosre boxes wale saare pahiyon par nikalta hai:

$$\text{score} = \frac{\#\{\text{wheels judged right}\}}{\#\{\text{wheels to judge}\}}$$

Jawab tab pass hota hai jab $\text{score} \ge 0.86$.

**`flat_wheels(home, flat, box, away)` likho.** `home` shape `(n, d)` ka float array hai, box `0` ki readings ke saath, aur `flat` mein uske `n` labels hain. `away` ki shape `(q, d)` hai, aur `box` mein 1 se `g` tak ke `q` box numbers hain. `q` whole numbers return karo, 0 ya 1. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur tumhare jawab print karta hai.
