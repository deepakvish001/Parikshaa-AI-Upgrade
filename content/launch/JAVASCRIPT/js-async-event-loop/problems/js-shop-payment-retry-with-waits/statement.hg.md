Ek dukaan ki card machine kabhi kabhi fail hoti hai. Dukaan ruk kar phir try karti hai, aur har pause pichhle se do guna hota hai.

**`async function retry(task, tries, sleep, base)` likho.**

- `task()` call karo. Ye resolve ya reject hone wala promise de sakta hai, ya **turant throw** kar sakta hai.
- Success par uski value par resolve karo.
- Agar error mein `fatal` `true` hai, to turant usi error se reject karo.
- Agar ye attempt number `tries` tha, to is aakhri attempt ke error se reject karo.
- Warna `await sleep(ms)` karo aur phir try karo. Pehla pause `base` ms, agla `2 * base`, phir `4 * base`, aur aise hi aage.

Function ke aas paas ka program likha hua hai. Uska `sleep` sirf number record karta hai; sach mein koi wait nahi hota.
