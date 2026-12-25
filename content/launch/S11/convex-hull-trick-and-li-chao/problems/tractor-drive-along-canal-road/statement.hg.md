Gaon ki nahar ke saath ek lambi sadak hai. Us par `n` tractor khade hain. Tractor `i` kilometre `x[i]` par hai, booking fee `fee[i]` leta hai, aur phir **bahar rehne ke har ghante** ke `rate[i]` rupaye.

`q` kisanon ko kaam karwana hai. Kisan `j` ka khet kilometre `p[j]` par hai aur use `h[j]` ghante jutaai chahiye. Tractor ek ghante me ek kilometre chalta hai, aur **khet tak** ke safar ka paisa bhi apne hourly rate se leta hai, bilkul jutaai ki tarah. Wapsi free hai. To tractor `i` ka kisan `j` ko kharch:

`fee[i] + rate[i] * (h[j] + |x[i] - p[j]|)`

Kisanon ka ek doosre par asar nahi.

**Har kisan ke liye saare tractors me se sabse kam kharch batao.**

Function `hireCosts(n, q, x, fee, rate, p, h)` likho (Python aur C me: `hire_costs`) jo `q` kharch lautaye.
