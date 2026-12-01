Hostel mess me Ramesh bhaiya dhule hue steel plates ek patli wall rack me rakhte hain. Plates upar se andar jaati hain aur upar se hi bahar aati hain, to jo plate sabse baad me rakhi gayi wahi sabse pehle nikalti hai. Rack me zyada se zyada `cap` plates aati hain. Har plate par ek number likha hai.

`q` commands hain, har line par ek:

- `put x`: plate `x` ko upar rakho. Agar rack me pehle se `cap` plates hain, to kuch nahi badalta aur jawab `FULL` hai. Warna jawab `OK` hai.
- `take`: upar wali plate nikaalo. Jawab uska number hai, ya `EMPTY` agar rack me koi plate nahi hai.
- `top`: upar wali plate ko bina nikaale dekho. Jawab uska number hai, ya `EMPTY` agar rack me koi plate nahi hai.

**Commands ko order me chalao aur har ek ka jawab apni alag line par print karo.**

Rack ko khud ek array par bane stack ki tarah banao: size `cap` ka ek array `a` aur rack par plates ki ginti `sz`, to upar wali plate `a[sz - 1]` hai. Teen functions likho:

- `pushPlate(x)` `true` lautata hai agar plate andar gayi aur `false` agar rack full hai;
- `popPlate()` upar wali plate nikaalta hai aur uska number lautata hai, ya `-1` agar rack khaali hai;
- `topPlate()` upar wali plate ka number bina nikaale lautata hai, ya `-1` agar rack khaali hai.

Python aur C me naam `push_plate`, `pop_plate` aur `top_plate` hain. Plate numbers kam se kam 1 hain, to `-1` kabhi asli plate nahi ho sakta.
