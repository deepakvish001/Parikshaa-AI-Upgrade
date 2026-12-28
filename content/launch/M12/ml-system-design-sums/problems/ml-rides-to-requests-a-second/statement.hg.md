Ek cab app mein kai services hain: fare model, ETA model, search wagairah. Machines khareedne se pehle team ko teen numbers chahiye.

Roz `users` log app kholte hain. Service $i$ ko har user se ek din mein `calls[i]` requests milti hain, aur wo har request par `size[i]` bytes likhti hai. Ek din ka data `keep[i]` din rakha jaata hai aur phir delete hota hai, isliye `keep[i] = 0` ho to kuch store nahi hota.

Requests din bhar barabar nahi aatin. `shape` mein har service ki ek row aur 24 columns hain, har ghante ka ek: service $i$ ki requests ghanton mein row $i$ ke anupaat mein bantti hain. Rows ka jod 1 **nahi** hota. Jis row mein sirf zero hain, wo service din bhar barabar chalti hai.

$$\text{load}_h = \frac{1}{3600} \sum_i \text{users} \cdot \text{calls}_i \cdot \frac{\text{shape}_{i,h}}{\sum_j \text{shape}_{i,j}}$$

**`daily_load(users, copies, days, calls, size, keep, shape)` likho.** Teen numbers return karo:

1. poore din mein poori app ki average requests per second;
2. sabse busy ghante mein poori app ki requests per second, yaani sabse bada $\text{load}_h$;
3. jab app theek `days` poore din chal chuki ho, tab disk par kitne gigabytes hain. Har byte `copies` baar store hota hai, aur ek gigabyte $10^9$ bytes hai. Service apne aakhri `keep[i]` dinon ka data rakhti hai, ya saare dinon ka agar app utni purani nahi hui.

Inputs ko mat badalna.
