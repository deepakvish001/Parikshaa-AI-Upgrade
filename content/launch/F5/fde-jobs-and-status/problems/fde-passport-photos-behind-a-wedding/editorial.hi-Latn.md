## Idea

Starter me har job apni photos printers par dhakel deta hai. Saare jobs koi nahi dekhta, isliye limit koi nahi rakh sakta. Ise ulta karo: **khaali printer poochhta hai** ki agli photo kaunsi. Ek function saare jobs dekhta hai, aur sirf wahi kuch bhejta hai. Dono niyam usi me rehte hain, ek saath kitni, aur baari kiski.

## Ek-ek kadam

**1. Kaam baantne ki ek hi jagah.** `fillPrinters` tab chalta hai jab kuch badla ho sakta hai: naya job, ya khatam hua print. Wo tab tak bharta hai jab tak koi printer khaali na rahe ya kuch baaki na rahe. Usme `await` nahi hai, isliye uske faisle ke beech kuch badal nahi sakta.

**2. Baari kiski?** "Sabse purana job pehle" limit to rakhta hai, par shaadi do ghante dukaan rok deti hai. "Printers par sabse kam photos" chhote orders ko andar aane deta hai: shaadi ka ek print khatam hote hi wo printer passport photos ko milta hai. Aur shaadi akeli ho to teeno use karti hai. Kisi ko batana nahi padta ki kaunsa order bada hai.

**3. Printer har haal me khaali karo.** Jam se bhi print khatam hota hai. Agar printer sirf safal print par wapas mile, to har jam ek printer hamesha ke liye le jaata hai: teen ke baad lab khadi hai, bina kisi error message ke. Isliye ginti `try` aur `catch` ke baad ghatti hai, dono ke liye.

**4. Samay par mana karo.** Bina limit ki line sirf dikkat chhupati hai: aaj wo orders le liye jaate hain jo agle hafte chhapenge. `503` ke saath `Retry-After` imaandaar jawab hai, aur dukaan ka program khud dobara aa sakta hai. Sirf wahi jobs gino jinka kaam baaki hai, subah wale nahi.

## Aam galtiyan

- Har job ke andar limit: har job ki 3 photos, aur do job hon to printers par 6.
- Teen-teen ke group par `Promise.all`: do printers sabse dheeme ka intezaar karte hain.

## Customer se kya kahein

"Printers ko kabhi utne se zyada nahi milta jitna wo sambhaal sakein, aur ab koi poori shaadi ke peeche nahi khada. Doosre orders hon to shaadi me thoda zyada samay lagta hai. Chautha printer kharido to ek number badalna hai."

## Poora solution

[[code-tabs]]
