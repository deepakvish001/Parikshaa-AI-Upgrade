Ek hostel mess `n` dinon me se har din ka profit ya loss likhta hai. Positive number profit hai, aur negative number loss. Warden ko **lagaataar dinon ka best stretch** chahiye: jiska total sabse bada ho.

`n` padho (1 ≤ n ≤ 2 · 10^5). Phir `n` integers `a[1..n]` padho, har ek |a[i]| ≤ 10^9 ke saath. 1 line par 3 numbers print karo: best total, stretch ka pehla din `l` aur aakhri din `r`. Din 1 se gine jaate hain. Stretch me kam se kam 1 din hota hai.

Agar kai stretches ka best total same ho, to wo print karo jo **sabse pehle khatam** hota hai. Agar phir bhi tie ho, to wo jo **sabse pehle shuru** hota hai.

3 cheezon par nazar rakho: har din loss ho sakta hai, total 2^31 paar kar sakta hai, aur tie niyam `>` ya `>=` aur `cur < 0` ya `cur <= 0` ka faisla karta hai.

`-120 300 -50 200 -400 150 100 -30` wale `8` dinon ke liye `450 2 4` print karo. `4 -4 1 3` wale `4` dinon ke liye stretches `1..1`, `3..4` aur `1..4` sab 4 dete hain, aur `1..1` sabse pehle khatam hota hai, to `4 1 1` print karo.
