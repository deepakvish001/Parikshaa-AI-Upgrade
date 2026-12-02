4 hal kiye udaharan un sections me hain jinhe wo sikhaate hain. Yahan wo 2 extra programs ke saath saath-saath hain, taaki tum 1 chun kar dobara chala sako.

| program | section | kya karta hai | kya dikhata hai |
|---|---|---|---|
| udaharan 1: parcels | mask = subset | 5 parcels ke saare 32 subset sums 2 tareekon se banata hai aur 16 kg ke 3 subsets list karta hai | mask ek subset hai, `sum[m ^ low] + w[i]` har mask par 1 step hai |
| udaharan 2: submasks | submasks enumerate | 13 ke 8 submasks aur 5 ke supermasks list karta hai, aur double loop ginta hai | `(s - 1) & m`, khaali submask, 3^k steps |
| udaharan 3: ticket codes | prefix XOR | n = 0 se 11 ke liye f(n) print karta hai aur XOR 0 wala sabse lamba stretch dhoondhta hai | period 4 wala pattern, prefixes ke pair ki tarah stretch |
| udaharan 4: pair sums | har bit alag | 6 values ke saare 15 pairs ka AND aur OR jodta hai, har baar 1 bit | `ones * (ones - 1) / 2`, ulta ginna, 64-bit totals |
| sensor program | upar ke bit se greedy | kam se kam 3 dinon ke stretch ka sabse bada AND banata hai | `ans \| (1 << b)` try karo, rakho ya chhodo |
| Gray program | Gray code | 3 bits ka Gray order print karta hai aur 16 bits tak check karta hai | `i ^ (i >> 1)`, har step 1 bit, waapas ka raasta |

Har program apne tez jawab ko ek dheeme, seedhe jawab se bhi check karta hai, jaise saare pairs ya saare stretches par loop. Agar tum program badlo aur wo check `no` kahe, to tumhare badlaav ne idea tod diya. Aage padhne se pehle pata karo kyun.

**Pehle andaaza lagao.** Udaharan 1 me kaun se subsets 11 kg ke hain? 16 kg walon ke complements, kyunki saare 5 ka wazan 27 hai: {4, 7}, {2, 9} aur {4, 2, 5}. Udaharan 2 me 10 = `1010` ke kitne submasks hain, aur kis order me? 4: 10, 8, 2 aur 0. Udaharan 3 me f(12) kya hai? 12 mod 4 = 0, to 12. Udaharan 4 me saare pairs par XOR ka jod kya hai? Har bit par ye ones · zeros hai: 8 + 9 · 2 + 8 · 4 + 9 · 8 = 130.

**Inhe badlo.** Udaharan 1 me target 27 karo to tumhe 1 subset milta hai, poora set, mask 31. 3 kg ka 6th parcel jodo: ab 64 masks hain, aur tareeka 1 6 · 64 = 384 steps leta hai. Sensor program me L = 1 karo: jawab sabse badi akeli value ban jaata hai, 63. L = 10 karo: ye saare 10 dinon ka AND ban jaata hai, jo 12 hai. Udaharan 3 me aakhri code 6 se 4 karo: aakhri prefix value 6 ban jaati hai, px[2] ke barabar, to positions 3 se 9 ka XOR bhi ab 0 hai. Sabse lambi length ab bhi 7 hai, aur program jo pehla milta hai wahi rakhta hai, positions 1 se 7.
