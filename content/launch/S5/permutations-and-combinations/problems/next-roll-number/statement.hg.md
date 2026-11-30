Vidya Niketan me exam office har roll number ko `n` numbers ki list ki tarah likhta hai, jaise `2 3 1`. Naye term ke liye office ke Mr. Iyer har student ko ek naya roll number dete hain jo **unhi numbers ka naya kram** hai: dictionary order me agla kram.

**Dictionary order.** Do kramon ko left se milao. Pehli jagah jahan wo alag hain wahi faisla karti hai: jis kram me wahan chhota number hai wo pehle aata hai. Numbers `1 2 3` ke kram, pehle se aakhri tak, ye hain: `1 2 3`, `1 3 2`, `2 1 3`, `2 3 1`, `3 1 2`, `3 2 1`.

To `2 3 1` ke baad agla roll number `3 1 2` hai. Numbers repeat ho sakte hain; tab ek kram ek hi baar gina jaata hai. `1 1 2` ke kram hain `1 1 2`, `1 2 1`, `2 1 1`.

Agar roll number pehle se **aakhri** kram hai (jaise `3 2 1`), to koi agla nahi hai. Tab Mr. Iyer **sabse chhote** kram se phir shuru karte hain, numbers badhte kram me (`1 2 3`).

**Har roll number ke liye `next` aur agla kram print karo, ya, agar wo aakhri kram tha, to `wrapped` aur sabse chhota kram print karo.**

Ek function `nextOrder(a)` likho (Python aur C me: `next_order`) jo array `a` ko usi jagah uske agle kram me badal de aur true lautaye, ya, agar `a` aakhri kram hai, to use sabse chhote kram me badal de aur false lautaye. Saare kram list mat karo: ek roll number me `70000` tak numbers ho sakte hain.
