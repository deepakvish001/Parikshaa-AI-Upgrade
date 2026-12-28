Dengue ke mausam mein ek clinic patient ko har subah ek naya test card deta hai. Card perfect nahi hota, isliye ek result se zyada kuch saabit nahi hota. Clinic ko ab tak ke **saare** cards ke baad bimaari ka chance chahiye.

Clinic ko teen numbers pata hain, teeno 0 aur 1 ke beech (kinaare shamil nahi):

- `prior`: kisi bhi card se pehle patient ke bimaar hone ka chance;
- `hit`: patient bimaar ho to card positive aane ka chance;
- `wrong`: patient healthy ho to card positive aane ka chance.

Patient ya to saari subah bimaar hai ya saari subah healthy. Ye pata ho to cards ek doosre se independent hain.

**`after_cards(prior, hit, wrong, cards, positives)` likho.** `cards` aur `positives` barabar length ke 1-D whole number arrays hain: patient `i` ne `cards[i]` cards use kiye aur unmein se `positives[i]` positive aaye. Usi length ke do float arrays return karo:

1. in cards ko dekh kar patient ke bimaar hone ka chance;
2. in cards ko dekh kar patient ka **agla** card positive aane ka chance.

Ho sakta hai patient ka ek bhi card na hua ho, ya das lakh ho chuke hon. Dono mein jawab sahi rehna chahiye. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
