Ek chai company apne `k` depots ko rounds mein khiskaati hai. Editor wala program neeche ke rules follow karna chahiye. Zyada tar maps par wo karta hai. Kuch maps par ek depot `nan` nikalta hai, aur kuch aur maps par do depot bilkul ek hi jagah par pahunch jaate hain. **Galti dhoondo aur `run_rounds(stalls, depots, rounds)` ko theek karo.**

Ek round ke rules, isi kram mein:

1. Har stall squared distance se apne sabse paas wale depot par jaata hai, depots wahan maane jaate hain jahan wo **round ki shuruaat** mein khade hain. Depots barabar paas hon to sabse chhota depot index jeetta hai. Stall $i$ ki apne depot se squared distance ko $g_i$ kaho.
2. Jis depot ke paas kam se kam ek stall hai, wo apne stalls ke mean par jaata hai.
3. Jis depot ke paas **koi** stall nahi hai, wo badhte index ke kram mein, sabse bade $g_i$ wale stall par jaata hai (tie par sabse chhota stall index). Ek round mein ek stall par ek hi depot aa sakta hai, isliye agla aisa depot agla sabse bada $g_i$ leta hai.

Step 3 mein $g_i$ ki values step 1 wali hi hain, aur wo stall is round mein apne purane depot ke mean mein bhi gina jaata hai.

`stalls` shape `(n, d)` ka float array hai aur `depots` shape `(k, d)` ka. Inhe mat badalna. Saare rounds ke baad ke depots return karo, shape `(k, d)`, aur step 3 wale kul kitne moves hue.

`1e-9` se kam farq wali distances barabar maani jaati hain, taaki rounding kabhi tie ka faisla na kare. Program ye pehle se karta hai.
