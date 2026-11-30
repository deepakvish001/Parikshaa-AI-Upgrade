Agra ka ek cold storage aaluon ko jamne se thoda upar rakhta hai. Ek sensor din me kai baar temperature likhta hai, degree ke dasve hisse me: `25` matlab 2.5 degree, `0` matlab theek 0 degree, aur `-3` matlab zero se 0.3 degree **neeche**. Agar temperature zero se neeche gire, to aalu jamne lagte hain, isliye manager jaanna chahte hain ki aisa pehli baar kab hua.

Tumhe `t` dinon ki readings milti hain. **Har din ke liye pehli negative reading ki position print karo, ya `0` agar us din koi negative reading nahi thi.**

Function `firstNegative(a)` likho. Ise ek din ki readings ka array `a` samay ke kram me milta hai, aur ye 0 se neeche wali pehli reading ki 1-based position lautata hai, ya 0 agar aisi koi nahi hai. Baaki program input padhta hai, har din ke liye tumhara function ek baar bulata hai aur har jawab alag line me print karta hai.

Theek 0 wali reading negative **nahi** hai. Positions 1 se ginti hain, isliye jawab 0 kabhi asli position nahi ho sakta.
