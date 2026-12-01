Patiala ke sports hostel me har athlete daud ka log rakhta hai: `a[1], ..., a[n]`, lagaatar `n` dinon me har din daude gaye kilometre.

Coach Gill ko ek number pasand hai jise woh **grit** kehte hain. Lagaatar dinon `l..r` (jahan `l ≤ r`) ke ek **stretch** ka grit hai

**grit(l..r) = (stretch me sabse kam doori) · (stretch ki kul doori)**

Stretch utna hi mazboot hai jitna uska sabse kamzor din, par har din total me judta hai. Athletes ki tulna ke liye coach log ke **har** stretch ka grit jodte hain.

**Saare stretches par grit(l..r) ka jod, modulo `1000000007`, print karo.**

Function `totalGrit(a)` (Python aur C me: `total_grit`) likho jo ye number lautaye. Stretch ek din ka bhi ho sakta hai. Agar stretch ke do din sabse kam doori share karein, to bhi stretch ka ek hi grit score hai. `10^5` dinon me lagbhag `5 · 10^9` stretches hain, to unhe ek-ek karke jodna bahut dheema hai; stack aur prefix sums se har din ka hissa gino.
