Ek underground intercom network me `n` joints aur `n - 1` cables hain. Kuch joints **ghar** hain (`home[i] = 1`), baaki sirf junctions (`home[i] = 0`). Koi bhi do ghar cables se baat kar sakte hain.

Kisi joint ki repair ke liye use aur usse judi saari cables band kar dete hain. Do gharon ka pair **alag** hua maana jaata hai agar dono me se koi band joint nahi hai, par ab wo baat nahi kar sakte.

**Wo joint batao jiski repair se sabse zyada ghar-pairs alag hote hain, aur pairs ki ginti.** Agar kai joints same sabse badi ginti den, to sabse chhota joint number lo.

Function `worstJoint(n, home, u, v)` likho (Python aur C me: `worst_joint`) jo joint aur pairs ki ginti lautaye.
