## Samasya

**Har shelf range ke liye sabse halki shuruati nihai nikaalo jisse uske saare block jud sakein.**

```text
Input     Output
4 1       2
3 1 8 2
1 4
```

2 kg se shuru karne par block halke se bhaari judte hain aur har ek fit hota hai. 1 kg se shuru karo to 8 wale block ke waqt nihai 7 kg hai, ek kg kam.

## Samasya samjho

- Block tabhi lag sakta hai jab nihai kam se kam utni bhaari ho.
- Block lagane se sirf wazan badhta hai, to halke block pehle lena kabhi bura nahi.
- Har plan alag hai.

> **Note:** Jawab kisi block ki, apne range ke halke blocks ke muqable, sabse badi kami hai.

## Hal tak pahuncho

### Example 1: ek atakne wala step

Blocks 2, 2, 9 aur sab par ek plan. 2 kg ki nihai dono chhote block leti hai aur 6 kg ho jaati hai. 9 wala 3 kg zyada bhaari hai, to shuruati nihai 5 karo. Ab nihai theek 9 tak pahunchti hai, jawab 5.

**Kyun ye example?** Yahan sabse bhaari block faisla karta hai, par 3 kg ka ek aur block ho to nahi, isliye poora range dekhna padta hai.

### Brute force

Har plan ke blocks sort karke scan karo. 50000 blocks par 20000 plans ke liye ye bahut slow hai.

### Optimal

Har shelf prefix ke liye wazan par segment tree ka ek version rakho jisme ginti aur jod ho. Do versions se koi bhi range milta hai. Taakat ko start + (abhi ki taakat se bhaari na hone wale blocks ka jod) karo aur dohrao. Badhna ruke to agla block uske rank se dhoondo aur start ko kami jitna badhao. Ek baar badhane ke baad agla atakne ka point do guna se zyada bada hota hai, to rounds kam hote hain.

## Code likho

Input padho, `lightestAnvils` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:starter-anvil-for-shelf-blocks-run]]

Time complexity O((n + q · log V) · log n), V is the largest weight hai aur extra space O(n log n) hai.

Aam galti: start sirf ek baar badhana, ya sirf sabse bhaari block dekhna.

**Jo pehle se le sakte ho use ek saath paar karo, aur sirf asli kami ka daam do.**
