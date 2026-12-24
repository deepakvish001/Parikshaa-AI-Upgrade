Gaon ke main pipe par laga water meter har ghante padha jaata hai, to `n` readings `a_1, a_2, ..., a_n` milti hain. Inspector lagataar `k` readings ka har group dekhta hai: ghante `1` se `k`, phir `2` se `k + 1`, aur aise hi aage.

Ek group ke liye wo uski `k` readings sorted kram me likhta hai (barabar readings alag-alag entries rehti hain). Phir padosi entries ke differences leta hai, jo `k - 1` differences hote hain.

**Har group ke liye in differences me sabse chhota batao, aur `k - 1` me se kitne differences uske barabar hain.**

Function `closestReadings(a, k)` likho (Python aur C me: `closest_readings`) jo har group ke liye ek pair lautaye.
