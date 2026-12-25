Panchayat chunaav ki ginti ki raat hai. `n` candidates hain. Ginti shuru hote waqt (time `0`) candidate `i` ke paas pehle se `a_i` postal votes hain, aur uske baad use lagataar `b_i` votes per hour milte hain. To time `t` ghante par candidate `i` ka total `a_i + b_i · t` hai (ye fraction bhi ho sakta hai).

**Overtake** matlab candidates ka ek pair aur ek time `t > 0` jab dono ke total barabar ho jaate hain, jo pehle alag the. Har pair se zyada se zyada ek overtake banta hai. Jin do candidates ka `a` bhi same aur `b` bhi same hai wo hamesha barabar rehte hain, to unse koi overtake nahi banta. Agar kai pairs ek hi time par barabar hote hain, to har pair alag gina jaata hai.

Saare overtakes ko time ke hisaab se likho, sabse chhota pehle. **`k`-ve overtake ka time batao, lowest terms wale fraction `p / q` ke roop me.** Agar overtakes `k` se kam hain, to jawab `-1` hai.

Function `kthOvertake(a, b, k)` likho (Python aur C me: `kth_overtake`).
