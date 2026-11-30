Green Valley School me cricket nets Coach Dhillon chalaate hain. Aaj `n` players aaye hain, aur har ek ne `1` se `n` tak ke number wala bib pehna hai. Practice match ke liye unhe theek `k` players ki team chahiye. Chunne se pehle wo **har** mumkin team dekhna chahte hain.

Team ek group hai: uske andar ka kram maayne nahi rakhta. To players `3` aur `1` ki team wahi hai jo players `1` aur `3` ki team, aur wo ek hi baar likhi jaati hai, `1 3` ki tarah.

**Kram.** Har team ko uske numbers badhte kram me likho. Phir teams ko dictionary order me list karo: chhote pehle number wali team pehle aati hai; agar pehle numbers barabar hain, to chhota doosra number faisla karta hai; aur aise hi aage. `n = 4` aur `k = 2` ke liye teams ye hain:

1. 1 2
2. 1 3
3. 1 4
4. 2 3
5. 2 4
6. 3 4

**`k` players ki har team isi kram me print karo, har line par ek, numbers ek-ek space se alag. Phir teams ki ginti print karo.**

Ise ek recursive function `pickTeams(n, k, start, cur, lines)` se likho (Python aur C me: `pick_teams`; starter tumhari language ke exact parameters dikhata hai). `cur` me ab tak chune gaye players badhte kram me hain, aur agla pick `start` ya usse bada hona chahiye. Function `start` se upar har mumkin agle player `p` ko try karta hai: `p` ko `cur` me jodta hai, `start = p + 1` ke saath khud ko call karta hai, aur `p` ko phir hata deta hai. Ye kabhi aisa `p` try nahi karta jiske baad team bharne ke liye bahut kam players bachen. Jab `cur` me `k` players ho jaate hain, wo `cur` ko `lines` me ek line ke roop me jodta hai. Ye lautata hai ki usne kitni teams list ki.
