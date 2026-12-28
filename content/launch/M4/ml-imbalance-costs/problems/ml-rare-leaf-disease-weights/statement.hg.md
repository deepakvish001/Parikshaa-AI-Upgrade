Nashik ke paas ek farm office tamatar ki pattiyon ki photos ko `k` kinds mein baant-ta hai, jinke number `0` se `k - 1` hain. Healthy pattiyan bahut hain aur kuch bimariyan rare hain, isliye galtiyon ki seedhi ginti us bimari ko mushkil se dekhti hai jo hamesha chhoot jaati hai.

Office har kind ko ek **weight** deta hai. Maano $n$ photos ki ginti hai, $n_c$ un photos ki ginti jinka sahi kind $c$ hai, aur $P$ un kinds ki ginti jo truth mein **kam se kam ek baar** aate hain. Tab

$$w_c = \frac{n}{P \cdot n_c}$$

Jo kind truth mein kabhi nahi aata, uska weight `0` hai.

Har photo apne **sahi** kind ka weight rakhti hai. **Weighted share of mistakes** yaani galat baanti gayi photos ka kul weight, divided by saari photos ka kul weight.

**`fair_mistakes(truth, guess, k)` likho.** `truth` aur `guess` barabar lambai ke 1-D whole-number arrays hain. Do cheezein return karo: `k` weights ka array, aur weighted share of mistakes. Guess aisa kind bhi ho sakta hai jo truth mein kabhi nahi hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
