## Samasya

**Allowed length ke drilling runs chuno, beech me zaroori aaram ke saath, taaki profit sabse zyada ho.**

```text
Input            Output
7 2 2 3 1 2      13
3 4 -5 2 2 2 1
```

Ghante 1 aur 2 ka chhota run 7 kamata hai aur use sirf ek ghanta aaram chahiye. Ghante 4 se 6 ka run 6 aur deta hai.

## Samasya samjho

- Run drill wale ghanton ka wo block hai jiske dono taraf aaram ho, to do runs kabhi chipak nahi sakte.
- Run ke baad ka aaram usi run ki length par depend karta hai, agle par nahi.
- Koi run na chunna bhi ek plan hai, profit 0.

> **Note:** "Abhi ke run ke ghante" wali state me n guna r values lagti hain. Poore runs chunne se ye dimension hat jaata hai.

## Hal tak pahuncho

### Example 1: ek start, do tarah ke run

Maano m 3 aur r 5 hai, aur ghante 10 par khatam hone wala run dekho. Kam se kam 2 ghante ke chhote runs ghante 8 ya 9 se shuru hote hain. Lambe runs ghante 6 ya 7 se. Har group ek window hai jo ant ghante 11 par jaane par ek aage khisakti hai.

**Kyun ye example?** Dono windows alag bharti hain, kyunki unke baad alag aaram chahiye.

### Brute force

Har ghante se r tak ki har run length try karo. n = 100000 aur r lagbhag n ho to karib 5 billion steps.

### Optimal

Maano P prefix sums hain aur free[s] ghante s se pehle ka best profit, jab wahan run shuru ho sakta ho. s se e tak ke run ki keemat free[s] + P[e] − P[s−1] hai. To chhote starts ki window aur lambe starts ki window me free[s] − P[s−1] ka maximum rakho. e par khatam hone wale best chhote aur lambe plan store karo. Phir free[e] in me se bada hai: free[e−1], e−1−g par khatam chhota plan, aur e−1−h par khatam lamba plan.

## Code likho

Input padho, `bestDig` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tunnel-boring-machine-runs-and-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: har ant ghante ke liye sirf ek best plan rakhna. Chhote run par khatam hone wala thoda chhota plan baad me behtar ho sakta hai.

**Jab streak ke niyam hon, to poori streak ek saath lo aur uska start deque se chuno.**
