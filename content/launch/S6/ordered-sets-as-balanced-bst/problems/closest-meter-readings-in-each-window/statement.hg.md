Lagataar `k` readings ke har group ko sort karke padosi readings ka sabse chhota gap batao, aur kitne gaps uske barabar hain.

- Input me `n` meter readings `a_1, a_2, ..., a_n` hain.
- Groups hain position `1` se `k`, phir `2` se `k + 1`, aur aise hi aage.
- Group ki `k` readings sort karo (barabar readings alag-alag entries rehti hain).
- Padosi entries ke differences lo. Ye `k - 1` differences hote hain.

**Har group ke liye sabse chhota difference batao, aur `k - 1` me se kitne differences uske barabar hain.**

Function `closestReadings(a, k)` likho (Python aur C me: `closest_readings`) jo har group ke liye ek pair lautaye.
