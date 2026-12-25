Railway cabin apna signal log ek number me rakhta hai jiske theek **32 bits** hain. Har bit ek round ki jaanch hai: `1` matlab signal chala, `0` matlab fail hua. Number ke left wale zero bits bhi fail rounds hi hain.

Station master **zyada se zyada ek** bit ko `0` se `1` kar sakta hai.

**Har log ke liye batao ki is correction ke baad 32 bits me paas-paas wale `1` bits ki sabse lambi run kitni ho sakti hai.**

Function `longestRun(n)` likho (Python aur C me: `longest_run`) jo ye length lautaye. Input me kai logs hain.
