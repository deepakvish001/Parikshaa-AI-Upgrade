## Samasya

**Scores ko kaise order karein ki TreeSet har player rakhe aur bataye kaun kahan hai?**

```text
Input           Output
4               1 virat
1 virat 40 30   2 rohit
1 rohit 40 30   virat
3 rohit         false -1
4 a 5 5 b 5 5
```

Do players ke 30 balls par 40 runs hain. Naam tie todte hain, isliye dono rehte hain aur `rohit` lead karta hai. Doosre sample mein `jay` ka naya score purane ki jagah leta hai.

## Samasya samjho

- Order: runs zyada se kam, phir balls kam se zyada, phir naam.
- Score kitni baar bhi put ho, player ek hi baar dikhta hai.

> **Note:** TreeSet ye tay karne ke liye `equals` kabhi call nahi karta ki cheez pehle se hai ya nahi.

## Hal tak pahuncho

### Example 1: gayab hota batter

Maan lo `compareTo` sirf runs aur balls dekhta hai. `dev` ko 9 balls par 12 runs ke saath put karo, phir `eva` ko usi score se. Set compare karta hai, `0` milta hai, aur maan leta hai ki `eva` pehle se hai. Size 1 hi rehta hai. Naam ko teesra step banao to dono order mein aa jaate hain, `dev` pehle.

**Kyun ye example?** koi error nahi aata, bas ek player gayab hota hai.

### Brute force

Players map mein rakho aur har sawaal par sort karo. Sahi hai, par hazaaron players hon to har sawaal sabko sort karta hai.

### Optimal

Record ka `equals` teeno hisson par hota hai, isliye `compareTo` bhi teeno use kare. Order ke liye `TreeSet<Score>` aur naam se current score ka `HashMap` rakho. Update ke liye purana object set se hatao, phir naya daalo. `first()` leader deta hai aur `higher(score)` theek neeche wala.

## Code likho

Ek `Board` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log n) hai aur extra space O(n) hai.

Aam galti: runs aur balls same hone par `compareTo` ko `return 0` par khatam karna, jisse players gir jaate hain.

**`compareTo` ko `equals` ke saath chalao, warna sorted set cheezein kho dega.**
