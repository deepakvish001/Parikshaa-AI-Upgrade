Tumhe agle `n` dino me pyaaz ki ek bori ka daam pata hai. Tum **zyada se zyada ek sauda** kar sakte ho: din `b` par ek bori khareedo aur baad ke din `s` par becho. **Sabse bada profit batao, aur wo khareedne ka din aur bechne ka din jo use dete hain.**

- Bori pehle sookhti hai, isliye `s - b` **kam se kam** `k` din hona chahiye.
- Khareedne aur bechne ke beech har din ka `c` rupaye kiraya lagta hai.
- Profit hai `price[s] - price[b] - c * (s - b)`.
- Sauda tabhi hota hai jab profit 0 se zyada ho. Agar koi allowed sauda 0 se zyada nahi kamata, to jawab `0 0 0` hai.
- Sabse bade profit wale saudon me sabse chhota `s - b` lo (kam storage). Phir bhi tie ho to sabse chhota bechne ka din `s` lo.

Function `bestDeal(k, c, price)` likho (Python aur C me: `best_deal`) jo profit, khareedne ka din aur bechne ka din lautaye. Din 1 se gine jaate hain.
