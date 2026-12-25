Ek metro shuttle depot se nikalkar `n` platforms se guzarti hai, kram `1` se `n` me. Wo depot se `0` se `d` tak kisi bhi poore minute par nikal sakti hai.

Har platform tak do tracks hain. Platform `i` ke liye, usse pehle wali jagah se pahunchne me pehle track par `a_i` minute aur doosre par `b_i` minute lagte hain. Driver har platform ke liye dono me se ek chunta hai.

Har platform par `p` kinds me se ek kind ke glass doors hain. Kind `O` (khula) aur `X` (band) ki string hai, har minute ka ek character, jo minute `0` se shuru hoti hai aur hamesha dohrati hai. Yaani minute `x` par `len` lambai wale kind ka character number `x mod len` chalta hai, ginti `0` se.

Shuttle ko har platform par apne doors kholne hain. Jis minute wo pahunche, agar platform ke doors khule hain to kaam turant ho jaata hai. Agar band hain, to wo us pehle minute tak rukti hai jab wo khule hon. Dono haal me wo usi minute me aage nikal jaati hai. Zaroorat se zyada wo kabhi nahi rukti.

**`0` se `T` tak ke un alag alag minutes ko gino jinme shuttle platform `n` par apne doors khol sakti hai.** Do plans se wahi minute mile to wo ek hi baar gina jaata hai.

Function `doorMinutes(d, T, kinds, stops)` likho (Python aur C me: `door_minutes`) jo ye ginti lautaye.
