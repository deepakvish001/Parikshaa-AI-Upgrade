Film set par har prop kisi department ka hota hai aur uska ek number hota hai. Uska **standard code** hai department capital letters mein, `-`, aur number **4 digits** mein: `CAM-0007`. Store wale laaparwahi se type karte hain: small letters, aage ke zeros gayab, aur code ke aage-peeche aur `-` ke aas paas spaces. To `  cam - 7 ` wahi prop code hai.

Do registers hain: subah **issued** codes aur raat ko **returned** codes, har piece ki ek line. Ek hi code ke kai pieces ho sakte hain. Code **abhi bahar** utni baar hai jitni baar issue hua minus jitni baar return hua. Ye zero ya kam ho to wo bahar nahi hai.

**Function `still_out(issued, returned)` likho.** Usse typed codes ki do lists milti hain aur wo bahar pade codes ke pairs `(standard code, pieces out)` ki list return karta hai, standard code ke text order mein sorted.

Function ke aas paas ka program cases padhta hai aur answer print karta hai.
