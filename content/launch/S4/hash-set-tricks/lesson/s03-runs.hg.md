**Sawaal:** values kisi bhi order me aati hain, repeats ke saath. Lagataar integers ka wo sabse lamba run kya hai jiske saare numbers maujood hain? Sorting ise O(n log n) me deta hai. Set ise O(n) me deta hai.

**Idea.** Har value ko set me daalo. Value x ek run ki **shuruaat** hai jab `x - 1` set me nahi hai. Sirf shuruaat se upar chalo: x + 1, x + 2, aur aage, jab tak agli value set me hai. Run ki length steps ki ginti plus 1 hai.

**Ye O(n) kyun hai.** Har distinct value theek 1 run me hoti hai, aur sirf us run ki shuruaat us par se chalti hai. To saari walks milkar distinct values se kam steps leti hain. `x - 1` ke n checks jodo, aur total average O(n) hai.

**Dheema version** har x se chalta hai, sirf shuruaat se nahi. Values 1, 2, ..., n ke liye 1 se walk n - 1 steps leti hai, 2 se n - 2, aur aise hi aage. Ye lagbhag n²/2 steps hain, ya n = 2·10^5 ke liye 2·10^10.

**Repeats.** Agar ek shuruaat 2 baar aati hai, to usse 2 baar chalna kaam dohraata hai. 1 ki n/2 copies aur run 1 se n/2 ke saath ye phir lagbhag n²/4 steps hain. Ilaaj: har shuruaat se ek baar chalo. Distinct values par loop chalao, ya ek doosra set `started` rakho, jaise hal kiya udaharan 1 karta hai. `unordered_set` ya `HashSet` par loop koi tay order nahi deta, aur C++ aur Java alag order me print karte hain. Isliye hal kiya udaharan 1 input par loop chalata hai aur jo pehle chal chuka use chhod deta hai.

**Hal kiya udaharan 1.** Jhansi ka ek sleeper coach apni booked berths booking order me likhta hai: `23 5 24 7 6 40 25 8 5 41 22 24 60 7 26`. Ye 15 bookings hain par 12 distinct berths, kyunki 5, 7 aur 24 galti se 2 baar book hue. Shuruaatein 5, 40, 22 aur 60 hain: 4, 39, 21 ya 59 me se koi book nahi hai. Blocks 5..8, 40..41, 22..26 aur 60..60 hain, aur sabse lambe me 5 berths hain.

Program walk steps bhi ginta hai. Har booking se chalna 23 steps leta hai. Sirf shuruaat se chalna 8 leta hai: 12 distinct berths minus 4 blocks.

> **Note:** Yahi check run ka ant bhi dhoondhta hai: x ant hai jab `x + 1` set me nahi hai. Shuruaatein ginna runs ginna hai.
