Farhan har raat kai training runs chalata hai, aur subah unke logs padhta hai. Log losses ki ek row hai $L_0, L_1, \dots, L_{m-1}$, har step ka ek. Wo chaar sawaal poochhta hai, hamesha isi kram mein, aur jis sawaal ka jawab **pehle** haan ho, wahi run ka naam deta hai:

1. `broken`: kya koi loss finite number nahi hai (`nan`, ya `inf` yaani anant)?
2. `runaway`: kya aakhri loss pehle loss se bada hai?
3. `bouncing`: kya bahut zyada turns hain? Step $i$, jahan $1 \le i \le m-2$, **turn** tab hai jab loss uske ek taraf sach mein upar aur doosri taraf sach mein neeche jaata ho: us tak neeche aur uske baad upar, ya iska ulta. Run bounce tab karti hai jab in $m-2$ inner steps mein se **aadhe se zyada** turns hon.
4. `stuck`: kya aakhri loss pehle loss ke aadhe se upar hai, jabki aakhri `window` losses mein sabse bada minus sabse chhota pehle loss ke sauve hisse se kam hai?

Agar har jawab nahi ho, to run `healthy` hai. Naam ke saath wo ek poora number likhta hai:

- `broken`: wo pehla step jiska loss finite nahi hai.
- `runaway` aur `healthy`: sabse chhote loss wala step; kai hon to sabse pehla.
- `bouncing`: turns ki ginti.
- `stuck`: sabse pehla step $s$ jahan se flat hissa shuru hota hai: $s$ se ant tak sabse bada minus sabse chhota loss pehle loss ke sauve hisse se kam hai.

**`diagnose(loss, window)` likho.** `loss` 1-D float array hai. Naam aur number return karo.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
