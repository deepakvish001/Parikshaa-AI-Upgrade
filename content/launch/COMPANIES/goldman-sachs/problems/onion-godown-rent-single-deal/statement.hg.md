Nashik ke ek trader ko agle `n` dino me pyaaz ki ek bori ka daam pata hai. Wo **zyada se zyada ek sauda** kar sakta hai: kisi din `b` par ek bori khareedo aur baad ke din `s` par becho.

Bori pehle godown me sookhti hai, isliye `s - b` **kam se kam** `k` din hona chahiye. Godown khareedne aur bechne ke beech har din ka `c` rupaye kiraya leta hai. Profit hai `price[s] - price[b] - c * (s - b)`.

**Sabse bada profit batao, aur wo khareedne ka din aur bechne ka din jo use dete hain.** Sauda tabhi hota hai jab profit 0 se zyada ho. Agar koi bhi allowed sauda 0 se zyada nahi kamata, to jawab `0 0 0` hai.

Agar kai saude sabse bada profit dete hain, to sabse chhote `s - b` wala lo (sabse kam storage). Phir bhi kai hon to sabse chhote bechne ke din `s` wala lo.

Function `bestDeal(k, c, price)` likho (Python aur C me: `best_deal`) jo profit, khareedne ka din aur bechne ka din lautaye. Din 1 se gine jaate hain.
