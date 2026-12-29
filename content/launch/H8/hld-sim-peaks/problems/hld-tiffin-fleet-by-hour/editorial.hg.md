## Samasya

**Din ke har ghante ko bas utne servers do jitne chahiye, jabki naya server paisa lagne ke kuch ghante baad hi kaam aata hai.**

```text
Input
2
{"orders": [20, 0, 0, 0, 0, 0, 100, 300, 600, 300, 200, 500, 2000, 1900, 400, 200, 200, 300, 700, 1500, 1400, 600, 200, 80], "server_rps": 200, "delay": 1, "most_new": 6, "most": 20, "price": 10, "budget": 1300}
{"orders": [20, 0, 0, 0, 0, 0, 100, 300, 600, 300, 200, 500, 2000, 1900, 400, 200, 200, 300, 700, 1500, 1400, 600, 200, 80], "server_rps": 200, "delay": 1, "most_new": 6, "most": 14, "price": 10, "budget": 5000}

Output
[1, 1, 1, 1, 1, 1, 3, 5, 5, 3, 9, 15, 15, 14, 3, 2, 3, 5, 11, 11, 10, 5, 2, 1]
load:ok starts:ok most:ok cost:ok
null
no design
```

Ghante 12 ko 15 ready servers chahiye. Wo ghante 11 se kiraye par hain, aur 6 naye servers ki seema ghante 10 me hi 9 rakhwa deti hai.

## Samasya samjho

- Bheed ghadi se pata hai, isliye kisi alarm ka intezaar nahi karna.
- Load hota server utna hi mehenga hai jitna kaam karta server.
- Server lautana muft aur turant hai; lena dheema hai. Isliye plan jaldi chadhta hai aur der se utarta hai.

> **Note:** Din ek gola hai. Aadhi raat ke baad ki bheed ke servers ka paisa pichhli shaam se lagta hai.

## Hal tak pahuncho

### Example 1: ek ghante ki bheed

Maan lo ghante 12 ko 9 ready servers chahiye, baaki sab ko 1, `delay` 1 hai aur `most_new` 3. Ghante 11 aur 12 ko 9 milte hain. Ghante 10 me kam se kam 6, ghante 9 me kam se kam 3, aur ghanta 8 wapas 1 par.

**Kyun ye example?** Inme se har number kisi baad ke ghante ki majboori hai. Isliye kisi plan me kisi ghante isse kam servers nahi ho sakte, aur kisi ka bill isse chhota nahi.

### Brute force

Ghante dar ghante har fleet aazmao aur pichhle `delay` ghanton ki fleet yaad rakho. 500 servers aur 3 ke delay par ye bahut zyada states hain.

### Optimal

Pehle nikaalo ki har ghante ko kitne ready servers chahiye, upar round karke. Ghante ki fleet uski aur agle `delay` ghanton ki sabse badi zaroorat hai. Phir ulta chalo aur jo ghanta agle se `most_new` se zyada neeche hai use uthao. Ghadi ke do chakkar lagao, taaki chadhai aadhi raat paar kar sake. Yahi sabse chhota plan hai, isliye sirf ise `most` aur `budget` se milate hain.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(24 · delay) hai aur extra space O(24) hai.

Aam galti: Bheed shuru hone ke pal par servers badhana. Bill 12:00 par badhta hai, aur madad 13:00 par aati hai, jab lunch khatam ho chuka hai.

**Jo bheed aati dikh rahi hai, uske servers us samay se order karo jab wo ready honge, us samay se nahi jab unki zaroorat hai.**
