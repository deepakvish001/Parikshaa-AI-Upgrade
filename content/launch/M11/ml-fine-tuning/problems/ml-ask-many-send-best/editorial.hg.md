## Samasya

**Exact nikaalo ki model se n baar poochkar sabse achhe reward wala jawab bhejne par kya bheja jaata hai.**

```text
Input     Output
2         0.375000000 0.250000000 0.375000000
3 2 2.8   2.500000000 0.130812036 4
3 1 3     0.000000000 1.000000000
1 2 1     2.000000000 0.000000000 0
2 3 4
5 2
0 1
```

Reward 3 wale do jawabon ke weights barabar hain, isliye wo 0.75 ko barabar baantte hain; bacha 0.25 wo chance hai ki dono draws reward 1 dein.

## Samasya samjho

- Barabari mein wo jawab jeetta hai jo pehle aaya, wo nahi jo list mein pehle hai.
- Weight 0 ka matlab jawab kabhi nahi aata, chahe uska reward sabse bada ho.
- Chauthi value mean reward ke baare mein hai, best jawab ke chance ke baare mein nahi.

> **Note:** Preference training ke liye ye ek mazboot baseline hai. KL zyada se zyada log n hota hai, isliye jawab sudharta hai aur model ki aadat thodi hi hilti hai.

## Hal tak pahuncho

### Example 1: do rewards

Reward 8 ka chance 0.2 aur reward 3 ka 0.8 hai. 2 draws mein dono 3 dein, iska chance 0.64 hai. To 8 bheje jaane ka chance 0.36 hai aur mean 3 · 0.64 + 8 · 0.36 = 4.8 hai.

**Kyun ye example?** Yahan 1 mein se ek ghatav kaafi hai; zyada rewards hon to har ek ko do powers ka farq chahiye.

### Brute force

Draws ko ek ke baad ek follow karo aur har jawab ke abhi tak best hone ka chance badalte jao. 100,000 draws aur hazaaron jawabon par ye bahut dheema hai.

### Optimal

n rewards ka best r tak tabhi hota hai jab har draw r tak ho, isliye chance F(r)ⁿ hai. Group ka chance paane ke liye r se sakht kam rewards ki wahi power ghatao. Is group ka pehla draw uske members mein p ke hisaab se hota hai. Isliye q/p poore group ke liye ek hi number hai, aur KL ko sirf group sums chahiye. Mean yaani sabse bada reward minus gaps guna F(r)ⁿ. n badhne par ye powers girti hain, isliye mean badhta hai aur halving sabse chhota n deta hai.

## Code likho

Input padho, `best_of` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m log m + m log(draws)) hai aur extra space O(m) hai.

Aam galti: Barabari ko barabar baant dena. Jo jawab teen guna zyada aata hai, wo pehle bhi teen guna zyada aata hai.

**Kai draws ke best ke liye poocho ki sab ek line ke neeche kab rehte hain.**
