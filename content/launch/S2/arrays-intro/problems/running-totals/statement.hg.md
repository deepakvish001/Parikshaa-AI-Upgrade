Meena Indore me ek tiffin service chalati hai. Har shaam wo din ka munafa rupees me likhti hai. Achhe din ye positive hota hai. Baarish wale din, jab kam log order karte hain, ye **zero ya negative** bhi ho sakta hai.

Wo `n` dino ke numbers ek notebook me rakhti hai, pehle din 1. Ab use unke neeche ek doosri line chahiye: har din ke baad, usne **ab tak kul** kitna kamaya?

**Har din ke liye running total print karo: din 1 se lekar us din tak (us din ko milakar) ke munafe ka jod.**

Munafe ko ek array me rakho aur ek function likho:

- `runningTotals(a)` size `n` ka ek naya array `r` lautata hai, jahan `r[i] = a[0] + a[1] + ... + a[i]`.

Kahani ka din `d` index `d - 1` par rakha hai. Running total kisi bhi ek din se bahut bada ho sakta hai: 10^9 rupees wale kai dino ke saath ye 2^31 - 1 se aage nikal jaata hai, isliye 64-bit numbers lo (C++ me `long long`, Java me `long`). Program 10^5 dino ke liye bhi tez rehna chahiye.
