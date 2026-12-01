Nashik ke paas Lasalgaon me desh ki sabse badi pyaaz mandiyon me se ek hai. Shinde kaka wahan pyaaz ka vyapaar karte hain, aur is season unke bhatije ne unke liye ek price forecast banaya jo bilkul sahi nikla: din `i` par pyaaz ki ek bori `price[i]` rupaye ki hai, kharidne aur bechne dono me.

Mandi me bheed hai, aur ek din me Shinde kaka kitni boriyan hila sakte hain ye trucks aur mazdooron par nirbhar hai. Din `i` par wo kuch boriyan **khareed** sakte hain ya kuch **bech** sakte hain, par us din **zyada se zyada `cap[i]` boriyan**. (Ek hi din khareedna aur bechna allowed hai, par bekaar hai: dono ek hi daam par hote hain.)

Wo season bina kisi bori ke shuru karte hain. Jo bori unke paas nahi, wo kabhi nahi bech sakte. Unka godown kitni bhi boriyon ke liye kaafi bada hai, aur rakhne me koi kharch nahi. Season ke aakhir me godown me bachi boriyan unke kisi kaam ki nahi.

**Har season ke liye Shinde kaka ka sabse bada munafa print karo: saari bikri ka paisa minus saari khareed ka paisa.**

Agar daam sirf girte hain, to kuch na karna sabse accha hai, aur jawab 0 hai.

`t` seasons hain (test cases). Function `bestProfit(price, cap)` likho (Python aur C me: `best_profit`) jo ek season ka jawab lautaye. Ek din `10^4` tak boriyan allow kar sakta hai, isliye ek-ek bori ka vyapaar bahut slow hai. Munafa `2^31` paar kar sakta hai: 64-bit integers lo.
