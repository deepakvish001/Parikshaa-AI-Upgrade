Parliament ek motion par vote kar rahi hai. `n` parties hain. Party `i` ke paas `w[i]` seats hain aur wo ek block ki tarah vote karti hai: `c[i]` percent probability se uski saari seats yes bolti hain, warna saari no. Parties ek doosre se independent faisla karti hain. Motion tab pass hota hai jab yes bolne wali seats **kam se kam `T`** hon.

Koi party result **decide** karti hai agar uske yes par motion pass ho aur uske no par fail ho, jabki baaki saare votes waise hi rahein.

**Har party ke liye probability batao ki wahi result decide karti hai.**

Har probability modulo `998244353` print karo: agar wo fraction `P/Q` hai, to `P · Q⁻¹ mod 998244353` print karo, jahan `Q⁻¹` wo number hai jisse `Q · Q⁻¹ ≡ 1`. Yahan `Q`, `100` ki kisi power ko divide karta hai, to ye number hamesha hota hai.

Function `decideChances(T, w, c)` likho (Python aur C me: `decide_chances`) jo `n` values kram se lautaye.
