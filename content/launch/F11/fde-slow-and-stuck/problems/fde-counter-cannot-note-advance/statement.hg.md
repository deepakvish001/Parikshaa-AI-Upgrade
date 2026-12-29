`make_proof` ko theek karo: wo card order ki row mein nayi proof tasveer rakhta hai, par **counter par kisi ko uske liye rukna na pade**.

**Customer ne kya dekha.** "Main Rs 5,000 advance leta hoon, Save dabata hoon, aur screen poore ek minute `row is in use` kehti hai." Ye un orders ke saath hota hai jinka proof ban raha hota hai.

**`make_proof(store, draw, no, tries)`** order `no` par inse kaam karta hai:

- `store.lock(no)` aur `store.unlock(no)` row ko lete aur wapas dete hain. `store.read(no)` row ki copy deta hai, `design`, `words`, `advance` aur `proof` wala dict, ya `None` agar order cancel ho gaya. `store.write(no, row)` poori row badal deta hai. Padhna aur likhna sirf tab jab lock tumhare paas ho. In chaaron mein time nahi lagta.
- `draw(design, words)` naya proof lautata hai. Isme time lagta hai, aur us dauraan counter row ka koi bhi field badal sakta hai ya order cancel kar sakta hai. Us waqt lock tumhare paas ho to wo rukte hain.

**Niyam**

1. Proof tabhi sahi hai jab row mein `design` aur `words` **ab bhi wahi hain jinse wo bana**. Tab use rakho, aur baaki sab waisa hi rehne do jaisa row mein **abhi** hai.
2. Agar is beech `design` ya `words` badal gaye, to row abhi jo kehti hai usse phir banao, kul zyada se zyada `tries` baar. `advance` ka badalna phir se banane ki wajah nahi hai.

`"done"` **return karo**; ya `"changing"` agar aakhri allowed drawing bhi purani nikli (row ko waisa hi chhod do); ya `"gone"` agar order cancel ho gaya.

Aas paas ka program store, drawing aur counter banta hai, aur jitne second koi ruka unhe jodta hai.
