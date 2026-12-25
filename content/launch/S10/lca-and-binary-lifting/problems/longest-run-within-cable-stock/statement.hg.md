Ek bijli board `n` poles par network plan kar raha hai. Pole `1` substation par hai. Possible lines ek tree banati hain: baaki har pole `i` ko pole `parent[i]` se `length[i]` metre cable se joda ja sakta hai.

`m` orders hain, aane ke order me. Order `j` pole `request[j]` ko jodne ko kehta hai. Kai orders ek hi pole ka naam le sakte hain.

Board **lagataar orders ka ek block** leta hai aur in lines me se bas utni bichhata hai ki block ke saare named poles **aapas me** jud jaayein. Unka substation tak pahunchna zaroori nahi. Bichhi hui cable zyada se zyada `budget` metre ho sakti hai.

**Block me sabse zyada kitne orders ho sakte hain, aur aise block ki pehli position nikaalo.** Agar kai blocks ka size wahi hai, to sabse pehle shuru hone wala lo. Positions `1` se shuru hoti hain.

Function `longestRun(n, parent, length, budget, request)` likho (Python aur C me: `longest_run`) jo size aur start lautaye.
