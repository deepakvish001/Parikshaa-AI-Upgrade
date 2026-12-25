Ek call centre me `k` departments aur `m` khuli complaints hain. Har complaint ko ek ya zyada departments chahiye.

Kal har department theek **ek** callback session rakhta hai, jisme wo apne saare zaroorat wale customers ko call karta hai. Department `i` ka session `d[i]` minute leta hai. Calling room ek hi hai, isliye sessions ek ke baad ek, bina break ke, tumhare chune hue order me chalte hain.

Complaint apne pehle zaroori session ke start se apne aakhri zaroori session ke end tak **khuli** rehti hai. Beech me chalne wale doosre departments ke sessions bhi gine jaate hain.

**Sessions ka aisa order chuno ki saari complaints ke khule minute ka total sabse kam ho, aur wo total batao.**

Function `minOpenMinutes(d, complaints)` likho (Python aur C me: `min_open_minutes`) jo ye lautaye. Har complaint bit mask ke roop me di jaati hai: bit `i - 1` set hai jab use department `i` chahiye.
