Tumhe shop receipt ki lines milti hain, har ek me **item**, **quantity** aur **ek unit ka price**, jaise `rice 2 45.50`. Total nikaalo. Wo bilkul exact hona chahiye: price ko decimal numbers ki tarah jodne par **ek paisa galat** aa sakta hai.

Price hamesha **dot ke baad theek do digits** ke saath likha hota hai: rupees, ek dot, aur paise. `45.50` matlab 45 rupees 50 paise, aur `0.05` matlab 5 paise.

**Receipt ka total do baar print karo: pehle paise ki ek poori sankhya ki tarah, phir rupees me dot ke baad theek do digits ke saath.**

Ek line ka total quantity guna price hai. Receipt ka total uski saari lines ka jod hai. Output ki doosri line me paise wala hissa hamesha do digits ka hota hai, to 5505 paise `55.05` print hota hai.

Starter code sirf dhaancha deta hai. Padhna, hal karna aur print karna tum khud likhte ho.
