Training circuit ek band loop hai jisme `n` checkpoints hain. Har checkpoint par pilot left mudta hai (`L`), right mudta hai (`R`) ya seedha udta hai (`S`). Instructor ki sheet `plan` me checkpoints `0` se `n - 1` ke ye letters udaan ke order me likhe hain.

Cadet ka recorder `flown` deta hai, wo bhi `n` letters. Usne **kisi bhi** checkpoint se shuru kiya ho sakta hai, aur loop **ulti taraf** bhi udaya ho sakta hai. Ulti taraf me checkpoints ulte order me aate hain, aur har left turn right ban jaata hai aur har right turn left.

**Batao ki `plan` se `flown` kaise ban sakta hai.** Jawab do:
- `F k` agar usne seedhi taraf udaya aur checkpoint `k` se shuru kiya;
- `B k` agar usne ulti taraf udaya aur checkpoint `k` se shuru kiya, yaani wo `k`, `k - 1`, `k - 2`, … se ghoomte hue guzri;
- `NO` agar dono me se kuch bhi mumkin nahi.

Agar forward chalta hai, to sabse chhote `k` ke saath `F` do. Sirf jab forward kabhi na chale, tab sabse chhote `k` ke saath `B` do.

Function `matchCircuit(plan, flown)` likho (Python aur C me: `match_circuit`) jo ye jawab text ke roop me lautaye.
