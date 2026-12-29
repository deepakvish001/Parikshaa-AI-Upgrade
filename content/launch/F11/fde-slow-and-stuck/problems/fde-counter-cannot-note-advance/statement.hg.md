Shaadi ke card chhaapne wale ek printer ka har order, order system mein ek row hai. Jab parivaar card ke shabd badalta hai, hamara program naya proof banwata hai, jisme ek minute tak lagta hai, aur use row mein rakhta hai.

**Customer ne kya dekha.** "Main dulhan ke pitaji se Rs 5,000 advance leta hoon, Save dabata hoon, aur screen kehti hai `row is in use`. Wo receipt ke liye haath badhaye poora ek minute khade rehte hain." Ye counter par din bhar hota hai, hamesha un orders ke saath jinka proof ban raha hota hai.

**`make_proof(store, draw, no, tries)` ko** order `no` ki row mein taaza proof rakhna **chahiye**, aur **counter par kisi ko uske liye rukna na pade**.

- `store.lock(no)` aur `store.unlock(no)` row ko lete aur wapas dete hain. `store.read(no)` row ki copy deta hai, `design`, `words`, `advance` aur `proof` wala dict, ya `None` agar order cancel ho gaya. `store.write(no, row)` poori row badal deta hai. Padhna aur likhna sirf tab jab lock tumhare paas ho. In chaaron mein time nahi lagta.
- `draw(design, words)` naya proof lautata hai. Isme time lagta hai, aur us dauraan counter ke log kaam karte rehte hain: wo row ka koi bhi field badal sakte hain, ya order cancel kar sakte hain. Us waqt lock tumhare paas ho to wo rukte hain. Kisi ko rukna nahi chahiye.
- Proof tabhi sahi hai jab row mein `design` aur `words` **ab bhi wahi hain jinse wo bana**. Tab use row mein rakho, aur baaki sab waisa hi rehne do jaisa row mein **abhi** hai.
- Agar is beech `design` ya `words` badal gaye, to row abhi jo kehti hai usse phir banao, kul zyada se zyada `tries` baar. `advance` ka badalna phir se banane ki wajah nahi hai.
- `"done"` return karo; ya `"changing"` agar aakhri allowed drawing bhi purani nikli (row ko waisa hi chhod do); ya `"gone"` agar order cancel ho gaya.

Program chalta hai. **`make_proof` ko theek karo.** Uske aas paas ka program store, dheemi drawing aur counter banta hai, aur jitne second koi ruka unhe jodta hai.
