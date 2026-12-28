Jo cook ek bahut bada order ek hi baar mein banata hai, wo baaki sab tables ko wait karata hai. Model server ki bhi yahi mushkil hai: ek bahut lamba prompt ek hi step mein padha jaaye, to har likha ja raha answer ruk jaata hai. Ilaaj ek **budget** hai: lambe prompts tukdon mein padhe jaate hain, har step mein thode tokens. Tum ise CPU par simulate karoge.

Request i time `arrive[i]` (milliseconds) par aati hai, uska prompt `prompt[i]` tokens ka hai aur answer mein use `need[i]` tokens milte hain. Arrivals kabhi ghatte nahi. Server ek ke baad ek steps mein kaam karta hai. Time T par shuru hone wala step aise bharta hai:

1. **Pehle answers.** Jis request ka prompt kisi pehle wale step mein poora padha ja chuka hai aur jise abhi tokens milne baaki hain, use **ek** token milta hai. Har ek kaam ka ek token gina jaata hai. Ye sabke liye hota hai, chahe wo `budget` se zyada hon.
2. **Phir prompts.** Agar answers ne d tokens liye, to `budget − d` bachte hain (d bada ho to kuch nahi). Ye un prompts ko jaate hain jo poore nahi padhe gaye, un requests ke jinka `arrive[i] ≤ T` hai, input ke order mein: pehla jitna le sakta hai leta hai, bacha hua agle ko jaata hai, aur aise hi aage.

Agar step mein kul w tokens ka kaam hai (answers aur prompt ke tukde), to wo itna chalta hai:

$$a + c \cdot w \ \text{ms}$$

Uske saare tokens step ke **ant** mein nikalte hain. Jis request ka prompt kisi step mein poora padh liya jaata hai, use usi step ke ant mein apna **pehla** token bhi milta hai, bina extra kaam ke; agar use aur tokens chahiye to agle step se wo answer ki tarah hissa leti hai. Agla step turant shuru hota hai. Agar karne ko kuch nahi hai, to server agli arrival ka wait karta hai.

**`small_plates(arrive, prompt, need, budget, a, c)` likho.** Pehle teen 1-D whole-number arrays hain. Ek array return karo jisme har request ke pehle token ka time ho, aur **longest gap**: ek hi request ke ek token se agle token tak ka sabse bada time, sab requests mein. Agar kisi request ko do tokens nahi milte, to wo 0 hai. Saare answers whole numbers hain. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
