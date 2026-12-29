`k` department sessions ka aisa order chuno ki saari `m` complaints ka total khula time sabse kam ho.

- Har complaint ko ek ya zyada departments chahiye.
- Har department theek **ek** session rakhta hai. Department `i` ka session `d[i]` minute leta hai.
- Sessions ek ke baad ek, bina break ke chalte hain.
- Complaint apne pehle zaroori session ke start se aakhri zaroori session ke end tak **khuli** rehti hai. Beech ke doosre departments ke sessions bhi gine jaate hain.

**Saari complaints ke khule minute ka sabse chhota mumkin total lautao.**

Function `minOpenMinutes(d, complaints)` likho (Python aur C me: `min_open_minutes`). Har complaint bit mask ke roop me di jaati hai: bit `i - 1` set hai jab use department `i` chahiye.
