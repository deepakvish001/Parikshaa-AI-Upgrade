## Samasya

**Toll, minimum aur maximum wale roads ke tree me pattiyan upar bhejo taaki profit sabse bada ho.**

```text
Input       Output
5           33
2 3 4 3 2
5 9 1 8 4
1 1 0 4
1 2 2 5
2 1 0 9
2 2 1 3
```

Jagah 5 ka ek kg aur jagah 2 ke teen kg road 2 ko bhar dete hain. Jagah 3 ke do kg loss par bhi bhejne padte hain. Profit 33 hai.

## Samasya samjho

- Road un saari pattiyon ko ginta hai jo us par se jaati hain, door ki jagahon wali bhi.
- Minimum ki wajah se profit negative ho sakta hai.
- Jab koi road apni limits me nahi reh sakta, to `IMPOSSIBLE` print karo.

> **Note:** `parent[i] < i` hai, isliye `n` se 2 tak chalne par saari branches us road se pehle milti hain jisme wo judti hain.

## Hal tak pahuncho

### Example 1: loss jo baad me chahiye

Jagah 3 ke paas price 1 wale 4 kg hain. Jagah 2 tak uske road ka toll 5 hai aur koi minimum nahi. 2 se factory wale road ko 3 kg chahiye aur toll 0 hai. Har kg 1 - 5 = -4 laata hai, to best profit -12 hai.

**Kyun ye example?** Road 3 par pattiyan bekaar lagti hain. Sirf agla road unhe zaroori banata hai, isliye loss ko jaldi mat phenko.

### Brute force

Har road ke liye exact kg par table, 30 million entries tak, saare splits try karke jodi hui.

### Optimal

Theek `x` kg ka best profit concave hai: har agla kg pichhle se zyada nahi laata. Isliye sirf gains rakho. Toll un sabko kam karta hai, jo ek lazy number kar deta hai. Maximum se upar ke sabse chhote gains hatao. Minimum se neeche ho to sabse bade gains ko locked sum me daalo. Locked kg aage ke tolls bhi dete hain aur jagah bhi lete hain. Branches ko small to large jodo, aur factory par 0 se upar ka har free gain jodo.

## Code likho

Input padho, `leafProfit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tea-leaf-roads-to-factory-run]]

Time complexity O(n log^2 n) hai aur extra space O(n) hai.

Aam galti: bhool jaana ki locked kg agle road ko bharte hain aur uska toll dete hain.

**Concave function apne slopes ki list hai, aur limits us list ko sirf siron par kaat-ti hain.**
