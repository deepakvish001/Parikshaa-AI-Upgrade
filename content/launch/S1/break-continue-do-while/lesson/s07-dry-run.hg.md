**Udaharan 4: kya n prime hai?** `isPrime` true se shuru hota hai. Loop 2 se n − 1 tak d try karta hai; jo pehla d n ko baante wo use false karta hai aur break karta hai. n = 35 ke liye:

| d | 35 % d | baad me isPrime | kaam |
|---|---|---|---|
| start | – | true | – |
| 2 | 1 | true | aage chalo |
| 3 | 2 | true | aage chalo |
| 4 | 3 | true | aage chalo |
| 5 | 0 | false | `break` |

Ye sambhav 33 me se sirf 4 rounds chala (d = 2 se 34). Flag false hai, isliye `not prime` chhapta hai.

13 jaise prime ke liye koi remainder 0 nahi hota, flag true rehta hai, aur `prime` chhapta hai. Loop ke baad hi pata chalta hai ki **koi bhi** d n ko nahi baant paaya.
