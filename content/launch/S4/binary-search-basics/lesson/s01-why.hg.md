Tumne sorted list me kai baar search kiya hai, bina soche. Dictionary me tum page 1 se nahi padhte. Tum use beech ke paas kholte ho, dekhte ho ki "mango" wahan ke words ke baad aata hai, aur pehla aadha phenk dete ho. Phir bache hue aadhe par yahi dobara karte ho. Kuch baar kholne ke baad tum sahi page par ho. Yahi **binary search** hai: beech me dekho, aur wo aadha phenk do jisme jawab ho hi nahi sakta.

`library-algorithms-and-utilities` me tumne `lower_bound` aur `Arrays.binarySearch` call kiye aur un par bharosa kiya. Is chapter me hum dabba kholte hain. Tum seekhoge:

- **aadha karne ka idea**, aur kyun isme n ki jagah sirf lagbhag log2 n baar dekhna padta hai;
- `lo`, `hi` aur `mid` wala **1 pakka template**, aur wo 1 vaakya jo use sahi saabit karta hai;
- 2 classic bugs: **mid me overflow** aur **infinite loop**;
- C++ aur Java me **library** kya lautati hai, aur kab apna `lowerBound` likhna chahiye;
- search ka frame-by-frame **dry run** kaise karte hain, taaki haath se bug pakad sako.

Ye itna zaroori kyun hai? Speed. 10^6 sorted values ka scan unme se 10^6 tak padhta hai. Binary search zyada se zyada 20 padhta hai. 10^5 values par 10^5 queries ke saath scanning lagbhag 10^10 steps hai aur kisi bhi time limit me fail hoti hai. Binary search lagbhag 1.7 · 10^6 steps hai aur kuch milliseconds me khatam hota hai.

| n | scan kitna padhta hai | binary search zyada se zyada |
|---|---|---|
| 10 | 10 | 4 |
| 1000 | 1000 | 10 |
| 10^6 | 10^6 | 20 |
| 10^9 | 10^9 | 30 |

Ye wo idea bhi hai jo interviewers ko sabse zyada pasand hai. Likhne me chhota hai aur galat karna aasaan hai. Zyaadatar galat versions sirf 1 ya 2 inputs par fail hote hain, jaise khaali range, gayab value ya aakhri element. Isliye hum 1 version seekhte hain jo hamesha sahi hai, aur har baar wahi use karte hain.

> **Note:** Binary search ko data **sorted order** me chahiye (ya, aur general baat, ek haan/na test jo sirf ek baar palatta hai). Unsorted array par ye bina kisi error ke galat jawab deta hai.
