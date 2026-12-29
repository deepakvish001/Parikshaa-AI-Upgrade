**Function `lockRules(rules)` likho.** Use `rules` object aur uske andar ke har object aur array ko, kisi bhi depth par, wahi par freeze karna hai.

Ek exception hai: `draft` naam ki key ke andar rakhi value, aur us value ke andar ka sab kuch, waisa hi chhodna hai. Jis object mein `draft` key hai wo phir bhi freeze hota hai.

Kuch hisse tumhare function se pehle hi simple `Object.freeze` se freeze ho sakte hain. Unke andar ki cheezein phir bhi khuli ho sakti hain.

Function ke aas paas ka program likha hua hai. Wo book padhta hai, `lockRules(rules)` call karta hai, har hisse ke reference se writes try karta hai aur book print karta hai.
