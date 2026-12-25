Ek cricket club apni rulebook ek nested object mein rakhta hai. Season shuru ho gaya hai, isliye ab koi ise badal nahi sakta. Secretary ke paas book ke **har hisse** ka reference pehle se hai aur wo unhi references se likhne ki koshish karega.

**Function `lockRules(rules)` likho.** Use `rules` object aur uske andar ke har object aur array ko, kisi bhi depth par, wahi par freeze karna hai. Ek exception hai: `draft` naam ki key ke andar rakhi value, aur us value ke andar ka sab kuch, waisa hi chhodna hai, kyunki coach use abhi likh raha hai. Jis object mein `draft` key hai wo phir bhi freeze hota hai.

Kuch hisse tumhare function se pehle hi simple `Object.freeze` se freeze ho sakte hain. Unke andar ki cheezein phir bhi khuli ho sakti hain.

Function ke aas paas ka program likha hua hai. Wo book padhta hai, `lockRules(rules)` call karta hai, writes try karta hai aur book print karta hai.
