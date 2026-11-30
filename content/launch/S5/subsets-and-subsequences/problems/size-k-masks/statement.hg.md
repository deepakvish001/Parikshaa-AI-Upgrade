Sunrise Public School district quiz me ek team bhej raha hai. Class 8 me `n` students hain, number `0` se `n − 1` tak, aur team me unme se theek `k` hone chahiye. Iyer sir chunne se pehle **har mumkin team** dekhna chahte hain.

Wo har team ko ek **mask** ki tarah likhte hain: ek number jiska bit `i` tab `1` hai jab student `i` team me ho. Bit `0` sabse neecha bit hai, keemat `1`; bit `i` ki keemat `2^i` hai. Jaise, 3 students ke saath mask `5` binary me `101` hai: bits `0` aur `2` set hain, to team students `0` aur `2` hain. Masks `0` (koi nahi) se `2^n − 1` (sab) tak jaate hain.

**Theek `k` students wali har team print karo, sabse chhote mask se sabse bade tak. Har line par mask decimal me, phir uske students ke naam bit `0` se upar ki taraf. Phir teams ki ginti print karo.** Teams ki ginti hamesha `C(n, k)` hoti hai.

Do functions likho: `countBits(mask, n)` lautata hai ki `mask` ke bits `0` se `n − 1` me se kitne `1` hain, aur `teamLine(mask, names)` ek mask ki line lautata hai (Python aur C me: `count_bits` aur `team_line`). Main hissa `0` se `2^n − 1` tak har mask par loop karta hai, aakhri wala bhi.
