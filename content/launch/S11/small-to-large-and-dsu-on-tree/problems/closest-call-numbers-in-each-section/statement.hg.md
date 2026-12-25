Ek city archive apna collection `n` sections ke tree me rakhta hai. Section `1` root hai, aur section `i > 1` section `parent[i]` ke andar hai. Har section ki apni ek file hai, jiska call number `num[i]` hai. Saare call numbers alag hain.

Paas paas ke call numbers wali files aasani se mix ho jaati hain. Kisi section ke liye us me aur uske neeche ke saare sections ki files dekho. In me se do files ke call numbers ka sabse chhota difference `d` hai, aur `k` un pairs ki ginti hai jinka difference theek `d` hai. Pair matlab do alag files, aur unka order maayne nahi rakhta.

**Har section ke liye `d` aur `k` batao.** Jis section me aur uske neeche sirf ek file hai, uske paas koi pair nahi: uska jawab `0 0` hai.

Function `closestPairs(n, parent, num)` likho (Python aur C me: `closest_pairs`) jo sections `1, 2, ..., n` ke `d` aur `k` lautaye.
