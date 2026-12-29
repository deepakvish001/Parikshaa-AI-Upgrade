Aisa model server simulate karo jo lambe prompts ko token **budget** ke andar tukdon me padhta hai, taaki ek lamba prompt har ban rahe jawab ko na jama de.

Request i time `arrive[i]` (milliseconds) par aata hai, `prompt[i]` tokens ka prompt hai, aur jawab me `need[i]` tokens milte hain. Arrivals kabhi girte nahi. Server ek ke baad ek steps me chalta hai. Time T par shuru hone wala step aise bharta hai:

1. **Pehle jawab.** Har wo request jiska prompt pehle kisi step me poora padha gaya aur jise abhi tokens chahiye, **ek** token paati hai. Har ek kaam ka ek token ginta hai. Ye sabke liye hota hai, chahe `budget` se zyada hon.
2. **Phir prompts.** Jawabon me d tokens lage hon to `budget − d` bachte hain (d bada ho to kuch nahi). Ye `arrive[i] ≤ T` wali requests ke adhoore prompts ko input ke order me jaate hain: pehla jitna use kar sake leta hai, bacha agle ko, aur aage aise hi.

Step me kul w tokens ka kaam ho (jawab aur prompt tukde), to wo itna chalta hai

$$a + c \cdot w \ \text{ms}$$

Uske saare tokens step ke **ant** me nikalte hain. Jis request ka prompt kisi step me poora ho, use usi step ke ant me apna **pehla** token bhi milta hai, bina extra kaam; aur tokens chahiye to agle step se wo jawab wali ban jaati hai. Agla step turant shuru hota hai. Karne ko kuch na ho to server agle arrival ka wait karta hai.

**`small_plates(arrive, prompt, need, budget, a, c)` likho.** Pehle teen 1-D whole-number arrays hain. Har request ke pehle token ka time wala array, aur **longest gap** **return karo**: ek hi request ke ek token aur agle ke beech sabse bada time, saari requests par. Kisi request ko do tokens na milein to 0. Saare answers whole numbers hain. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
