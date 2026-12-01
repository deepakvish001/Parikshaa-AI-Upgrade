Asha ka cycle stand 1 se `n` tak numbered tokens deta hai. Raat ko `n` tokens wapas aate hain. Ek number do baar aaya, aur isliye ek number gaayab hai. Dono dhoondho.

Pehli line par `n` padho (2 ≤ n ≤ 10^5). Phir `n` token numbers padho, har ek 1 se `n` tak, **kisi bhi kram** me. Theek 1 number do baar aata hai, aur theek 1 number nahi aata. 2 numbers print karo: jo do baar aaya, phir gaayab wala.

O(1) extra memory use karne ki koshish karo: token array ko in place badlo, kuch variables ke saath. Judge tumhari memory nahi dekh sakta, to wo sirf jawab jaanchta hai. Phir bhi aisa karo: interviewer yahi maangta hai.

3 cheezon par nazar rakho: swap se pehle seat nikaalo, seat par pehle se copy ho sakti hai, aur gaayab number khud `n` ho sakta hai.

`6` tokens `4 1 6 2 6 5` ke liye number 6 do baar aaya aur 3 gaayab hai, to `6 3` print karo. `2` tokens `2 2` ke liye `2 1` print karo.
