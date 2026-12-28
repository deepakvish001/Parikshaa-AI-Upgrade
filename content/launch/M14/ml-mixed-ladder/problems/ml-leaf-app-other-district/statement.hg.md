Ek app leaf ki photo dekhkar `k` bimaariyon mein se har ek ka chance deta hai. Usne ye ek district mein seekha jahan saare bimaar patton mein bimaari $j$ ka hissa $o_j$ tha, aur uske chances **us district ke liye** sahi hain. Ab wo doosre district mein chal raha hai. Wahan bimaari $j$ wala patta bilkul waisa hi dikhta hai jaisa ghar par bimaari $j$ wala, par bimaariyan ab **pehle jitni aam nahi hain**. Naye patton ko kisi ne check nahi kiya; hamare paas unmein se `n` ke liye sirf app ke chances hain.

Naye rates ke kisi bhi guess $r$ ke liye ek patte ke chances **theek** kiye ja sakte hain: wo rates $r$ wale district ke liye sahi chances ban jaate hain. Kaise, ye tumhe nikalna hai.

Naye rates `rounds` rounds mein nikalo:

- Pehla guess purane rates `old` hain.
- Har round mein har patte ke app wale chances ko abhi ke guess ke liye theek karo. Bimaari $j$ ka naya guess saare `n` patton par uske theek kiye chance ka mean hai.

Phir app ke chances ko ek baar aur, aakhri rates ke liye, theek karo aur har patte ke liye ek spray chuno. `cost[s][j]` rupayon mein nuksaan hai jab spray `s` bimaari `j` wale patte par lagta hai. **Sabse kam expected nuksaan** wala spray chuno. Jin nuksaan mein `0.000000001` se kam farq ho wo barabar maane jaate hain; tab sabse chhota spray number jeetta hai.

**`move_app(chance, old, cost, rounds)` likho.** `chance` ka shape `(n, k)`, `old` ka `(k,)` aur `cost` ka `(q, k)` hai, `q` sprays ke liye. Aakhri rates, `n` chune hue sprays aur saare patton par chune hue sprays ka kul expected nuksaan return karo.

Rounding ki wajah se `chance` ki row ka sum 1 se zara kam ya zyada ho sakta hai; theek kiye chances ka sum hamesha 1 hai. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
