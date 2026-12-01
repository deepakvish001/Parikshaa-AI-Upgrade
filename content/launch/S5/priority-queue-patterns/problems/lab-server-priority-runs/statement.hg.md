Bhopal ke ek college ke robotics club ke paas models train karne ke liye ek purana server hai. Members din bhar use jobs bhejte hain. Job `i` (jobs 1 se `n` tak numbered hain) samay `a[i]` par aata hai, use server par `d[i]` minute chahiye, aur uski ek priority `p[i]` hai: **bada number zyada urgent hai**.

Server **ek baar me ek job** chalata hai, aur ek baar job shuru ho jaaye to ant tak chalta hai; use koi nahi rok sakta. Jab bhi server khaali hota hai, wo un jobs ko dekhta hai jo **aa chuke hain aur abhi chale nahi**, aur sabse acchha shuru karta hai:

1. jiski **priority sabse badi** ho;
2. barabar priority me, jo **sabse pehle aaya**;
3. unme, jiska **number chhota** ho.

Jo job theek usi pal aata hai jab server khaali hota hai, wo pehle se maujood maana jaata hai aur chuna ja sakta hai. Agar koi job intezaar nahi kar raha, to server **agle job ke aane tak khaali baitha rehta hai**. Samay 0 par server khaali hai.

Job ka **waiting time** uske aane aur shuru hone ke beech ka samay hai.

**Jobs kis kram me chalte hain wo print karo, aur saare jobs ka kul waiting time.**

Jobs kisi khaas kram me nahi diye gaye. Function `runOrder(a, d, p)` likho (Python aur C me: `run_order`), jo dono deta hai.

Kul waiting time `2147483647` paar kar sakta hai: 64-bit number lo (C++ aur C me `long long`, Java me `long`).
