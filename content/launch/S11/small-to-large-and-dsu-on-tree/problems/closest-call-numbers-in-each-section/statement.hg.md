Archive `n` sections ka tree hai: section `1` root hai, aur section `i > 1` section `parent[i]` ke andar hai. Har section me call number `num[i]` wali ek file hai, aur saare call numbers alag hain. **Har section ke liye `d` aur `k` batao.**

- Section aur uske neeche ke saare sections ki files dekho.
- `d` in me se do files ke call numbers ka sabse chhota difference hai.
- `k` un pairs ki ginti hai jinka difference theek `d` hai. Pair matlab do alag files, order koi bhi.
- Jis section me aur uske neeche sirf ek file hai, uske paas koi pair nahi: uska jawab `0 0` hai.

Function `closestPairs(n, parent, num)` likho (Python aur C me: `closest_pairs`) jo sections `1, 2, ..., n` ke `d` aur `k` lautaye.
