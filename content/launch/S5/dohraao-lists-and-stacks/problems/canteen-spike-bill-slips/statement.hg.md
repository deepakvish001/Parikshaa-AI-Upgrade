Nashik ke ek polytechnic college ki canteen me Shinde kaka har order ek chhoti bill slip par likhte hain aur use **spike** me ghusa dete hain: counter par lagi ek lambi keel. Nayi slip hamesha **upar** jaati hai, aur slip sirf upar se hi nikal sakti hai.

Kaka ka beta Omkar hisaab rakhta hai. Orders ke beech wo poochta hai ki aakhri slips me kitne paise hain, isliye tumhe `q` commands milte hain, har line par ek:

- `+ x`: `x` rupaye ki nayi slip spike ke upar jaati hai.
- `-`: upar wali slip nikaal di jaati hai, kyunki wo order cancel hua. Agar spike khaali hai, to kuch nahi hota.
- `? k`: Omkar **upar ki `k` slips ka total** poochta hai. Agar spike par `k` se kam slips hain, to jawab un sab ka total hai, aur khaali spike ke liye `0`.

**Har `?` ke liye jawab apni alag line par print karo.**

Example ke liye commands `+ 50`, `+ 20`, `+ 30`, `? 2`, `-`, `? 5`, `+ 15`, `? 2` lo. Pehla sawaal slips 50, 20, 30 (top aakhir me) dekhta hai aur upar ki do jodta hai: 20 + 30 = 50. Phir 30 nikal jaati hai. Doosra sawaal 5 slips maangta hai, par sirf 2 bachi hain, to jawab 50 + 20 = 70 hai. 15 ki slip lagne ke baad upar ki do slips 20 aur 15 hain: 35.

Teen functions likho: `pushSlip(x)`, `pullSlip()` aur `topTotal(k)` (Python aur C me: `push_slip`, `pull_slip`, `top_total`). 60000 tak commands ho sakte hain, aur ek sawaal lambe spike ki har slip maang sakta hai, isliye har sawaal par `k` slips ek-ek karke jodna bahut dheema hai: har function ko `O(1)` time ka banao.

Ek total `6 · 10^13` tak ja sakta hai, isliye 64-bit numbers lo (C++ aur C me `long long`, Java me `long`).
