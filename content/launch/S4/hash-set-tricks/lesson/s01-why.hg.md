Hash set tum `hash-sets-and-maps` se jaante ho aur frequency map `hashing-patterns` se. Ye chapter **tricks** ke baare me hai: chhote ideas jo ek saade set ko un sawaalon ka jawab bana dete hain jo pehli nazar me mushkil lagte hain.

| sawaal | trick | time |
|---|---|---|
| lagataar numbers ka sabse lamba run kya hai? | sirf run ki shuruaat se chalo, jahan `x - 1` set me nahi hai | O(n) |
| kya main is cell me pehle aa chuka hoon? | pair (x, y) ko 1 key me pack karo | har kadam O(1) |
| kya pichhle k dinon me koi repeat hai? | ek set jo sirf aakhri k values rakhta hai | O(n) |
| kya 2 values ek doosre se t ke andar hain, zyada se zyada k doori par? | t + 1 chaudai ke buckets | O(n) |
| kaunse points 1 line par hain? | direction (dx, dy) ko uske gcd se bhaag do | O(n log C) |

Ye sawaal asli kaam se aate hain. Railway clerk ko booked berths ka sabse lamba block chahiye, taaki family saath baith sake. Delivery robot ko pata hona chahiye ki wo kab us cell me aa gaya jo wo pehle saaf kar chuka hai. Cold store tab alarm bajata hai jab 2 kareebi readings time me bahut paas aa jaayein. Map app un sadkon ko group karta hai jo ek hi direction me chalti hain.

Har trick set se phir bhi 1 hi baat poochhti hai: **kya ye maujood hai?** Jawab average O(1) ka hai. Hunar ye chunne me hai ki set me **kya** daalo. Wo value khud ho sakti hai, ek pair, sirf aakhri k values, bucket number, ya ek direction.

Har sawaal ka brute force pairs compare karta hai: lagbhag n²/2 checks, jo n = 2·10^5 ke liye 2·10^10 hain. Tricks ise lagbhag n set steps tak le aati hain.

> **Note:** Sorting bhi in me se bahut sawaal O(n log n) me hal karta hai. Section 6 dikhata hai ki sorting kab behtar hai.
