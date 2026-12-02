Zyaadatar problems tumse ek number dhoondhne ko kehte hain: ek ginti, ek minimum, YES ya NO. Ek **constructive** problem iski jagah ek cheez maangta hai: "ek array print karo", "ek string print karo", "1..n ka ek permutation print karo" jisme koi property ho, ya -1 agar aisa kuch hai hi nahi. Aksar statement 1 aur line jodta hai: **agar kai jawab hain, to unme se koi bhi print karo**.

Isse kaam badal jaata hai. Tum kisi bade space me sabse achha jawab nahi dhoondh rahe. Tum 1 aisa jawab bana rahe ho jo chale, aur wo jitna simple ho, utna achha. Sabse achhi constructions 1 line me aa jaati hain: "n + 1, n + 2, ..., 2n", "x, d, d", "2, 3, ..., n, 1".

Codeforces ko ye problems bahut pasand hain. Div 2 ke kai A aur B problems, 800 se 1400 rating wale, constructions hote hain, aur ye bahut se ratings tay karte hain. Interviews me ye kam poochhe jaate hain. Interviewer tumhe ek algorithm par sochte hue sunna chahta hai, aur construction aksar 1 idea hota hai jo ya to dikh jaata hai ya nahi. Zyaadatar ICPC sets me 1 ya 2 hote hain. To ye chapter zyaada contests ke liye hai, par jo aadatein ye sikhaata hai wo har jagah kaam aati hain: chhote cases try karo, wo dhoondho jo badal nahi sakta, aur apna code bina judge ke test karo.

S3 (800 ke archetypes) me tum pehli shape se mile the: "koi bhi valid jawab print karo, ya -1". Wahan tumne 1..n ko 1 se shift kiya taaki koi number apni jagah par na rahe, aur ek andaaze wale pattern ko brute force se milaaya. Ye chapter aage jaata hai, 4 steps me jo tum har construction par use karoge:

1. **Chhote n haath se.** n = 1, 2, 3, 4, 5 ko kaagaz par ya ek chhote brute force se hal karo, aur jawabon ko dekho.
2. **Invariant.** Wo cheez dhoondho jo batati hai ki jawab kab -1 hai, aur use prove karo.
3. **Tukde.** Jawab kuch standard shapes se banao: alternating, reverse, zig-zag, shift, pairing.
4. **Checker.** Ek function likho jo jawab ko test kare, aur ek loop ko har chhote n ke liye tumhari construction test karne do.

Aakhri 2 sections ek galat-fehmi se ladte hain jo bahut se learners ki pehli construction kharaab karti hai: ye maanna ki tumhara output sample jaisa dikhna chahiye.
