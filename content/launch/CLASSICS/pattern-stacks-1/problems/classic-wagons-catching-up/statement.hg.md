Ek railway yard me `n` wagons ek lambi seedhi line par aage ki taraf ludhak rahe hain. Wagon `i` position `pos[i]` metres se shuru hota hai aur `speed[i]` metres per second se chalta hai. Positions line ke peeche se aage ki taraf di gayi hain, yaani wagon `i + 1` wagon `i` se aage shuru hota hai.

Har wagon ko ek point maano. Jab koi wagon apne aage wale wagon tak pahunchta hai, to dono **jud** jaate hain aur aage wale ki speed se saath chalte hain. Juda hua group bhi aise hi chalta hai: wo jis group tak pahunchta hai uski speed le leta hai. Koi overtake nahi kar sakta, aur speed kisi aur wajah se nahi badalti.

**Har wagon ke liye seconds me wo time batao jab wo pehli baar apne theek aage wale wagon tak pahunchta hai, ya `-1` agar kabhi nahi pahunchta.**

Function `couplingTimes(pos, speed)` likho (Python aur C me: `coupling_times`) jo ye `n` times lautaye.
