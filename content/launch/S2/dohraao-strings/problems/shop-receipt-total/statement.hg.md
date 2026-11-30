Kanpur ki Sharma General Store har grahak ke liye ek **receipt** print karti hai. Receipt ki har line me ek **item**, ek **quantity** aur **ek unit ka price** hai, jaise `rice 2 45.50`.

Purani billing machine prices ko decimal numbers ki tarah jodti thi, aur kabhi-kabhi total **ek paisa galat** aata tha. Maalik ek naya program chahte hain jo hamesha bilkul sahi ho.

Price hamesha **dot ke baad theek do digits** ke saath likha hota hai: rupees, ek dot, aur paise. `45.50` matlab 45 rupees 50 paise, aur `0.05` matlab 5 paise.

**Receipt ka total do baar print karo: pehle paise ki ek poori sankhya ki tarah, phir rupees me dot ke baad theek do digits ke saath.**

Ek line ka total quantity guna price hai. Receipt ka total uski saari lines ka jod hai. Output ki doosri line me paise wala hissa hamesha do digits ka hota hai, to 5505 paise `55.05` print hota hai.

Starter code sirf dhaancha deta hai. Padhna, hal karna aur print karna tum khud likhte ho.
