Spelling theek karne wala ek model apni data pipeline dobara likhe jaane ke baad kharab ho gaya. Purani aur nayi dono pipelines mein `n` stages hain, 1 se `n`, ek ke baad ek. Kisi stage par dekha ja sakta hai ki dono pipelines wahan kya nikaalti hain. Isme ek ghanta lagta hai, isliye tool jitni kam ho sake utni comparisons karta hai.

**Kya pata hai.**

- Dono pipelines ek hi raw text padhti hain; use stage 0 kaho. Stage `n` ke outputs alag hain.
- Outputs ek baar kisi stage par alag ho gaye, to baad ki har stage par alag rehte hain.
- Kuch stages aisa kuch nahi likhti jise compare kiya ja sake.

**`blame(n, ask)` ko kya karna chahiye.** `ask(stage)`, jahan stage 0 se `n` tak hai, teen shabdon mein se ek deta hai: `"same"`, `"different"`, ya `"skip"` jab ye stage compare nahi ho sakti. Pair `(good, bad)` return karo:

- `good` wo **aakhri** stage hai jo compare ho sakti hai aur `"same"` deti hai; 1 se aage aisi koi stage na ho to 0.
- `bad` wo **pehli** stage hai jo compare ho sakti hai aur `"different"` deti hai.

Yaani dono ke beech ki har stage `"skip"` kehti hai, aur galti `good` ke baad aayi aur `bad` ke baad nahi. Stages 0 aur `n` hamesha compare ho sakti hain.

**Limit.** $s$ un stages ki ginti hai jo compare nahi ho sakti; function ko $s$ nahi bataya jaata. Ek case mein zyada se zyada

$$\lceil \log_2 n \rceil + s + 2$$

sawaal pooche ja sakte hain, dohraye hue bhi gine jaate hain ($\lceil \cdot \rceil$ upar round karta hai). Ek bhi zyada hua to program `Too many questions` print karke ruk jaata hai.

**Kya dikhta hai.** Jin pipelines ki har stage compare ho sakti hai, unpar tool hamesha sahi raha. Is wali par usne ant ke paas ki ek stage ko doshi bataya. Ek insaan ne bahut pehle ki ek stage ke outputs dekhe, aur wo pehle se alag the.

Program chalta hai. **Jo galat hai use dhoondho aur `blame` ko theek karo.** Baaki program sahi hai.
