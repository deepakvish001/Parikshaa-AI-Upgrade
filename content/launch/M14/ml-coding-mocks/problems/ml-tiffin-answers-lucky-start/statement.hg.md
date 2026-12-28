**Interviewer:** "Grouping ka loop tum pehle likh chuke ho. Ab main do rules badalta hoon. Rows ke weights hain, aur shuru ke centres koi nahi deta: tum khud draw karte ho."

Ek tiffin service ne gharon se poocha ki unhe khana kitna namkeen, khatta aur teekha pasand hai. `x` ki row `i` ek jawab hai, aur `w[i]` un gharon ki ginti hai jinhone theek yahi jawab diya. Ye 0 bhi ho sakti hai. Hume `k` groups chahiye.

**Shuru ke centres draw karna.** Tumhe `k` numbers `u[0], ..., u[k-1]` milte hain, har ek 0 ya usse zyada, par 1 se kam. Draw `j` ke liye har row ka ek chance number $a_i$ hai:

- pehle draw mein $a_i = w_i$;
- baad mein $a_i = w_i \cdot D_i^2$, jahan $D_i^2$ row `i` se pehle draw ho chuke **sabse paas** ke centre tak ki squared distance hai.

$A = \sum_i a_i$ ke saath, sabse chhota `i` lo jiske liye $a_0 + a_1 + \dots + a_i > u_j \cdot A$ ho. Agar $A = 0$ ho, to row 0 lo. Wahi row centre number `j` hai. Sums ko jaise hain waise hi compare karo, pehle divide mat karo: tab wo exact hain.

**Loop.** Ek round ye karta hai:

1. Har row wo centre chunti hai jiski squared distance sabse kam ho. Sabse kam se $10^{-6}$ tak upar ki squared distances barabar maani jaati hain, aur sabse chhota centre number jeetta hai.
2. Agar ye pehla round nahi hai aur kisi row ne apna chunaav nahi badla, to ruk jao. Ye round gina jaata hai.
3. Har centre apni chunne wali rows ke weighted mean $\sum w_i x_i / \sum w_i$ par jaata hai. Agar in rows ke weights ka sum 0 ho, ya koi row hi na ho, to wo wahin rehta hai.

`limit` rounds ho jaayein tab bhi ruk jao.

**`group_answers(x, w, u, limit)` likho.** Paanch cheezein return karo: draw hui `k` row numbers, aakhri round mein har row ka chunaav, shape `(k, d)` ke final centres, rounds ki ginti, aur **spread** $\sum_i w_i \|x_i - c_i\|^2 / \sum_i w_i$, jahan $c_i$ us centre ki final jagah hai jise row `i` ne chuna. Inputs ko mat badalna.
