## Samasya

**Ek binary tree ko doosre ke upar rakho aur merged tree lautao.**

```text
Input   Output
4       5
5 2 3   6 2 3
3 0 0   7 4 0
2 0 4   8 0 5
9 0 0   7 0 0
4       9 0 0
1 2 3
4 4 0
6 0 0
7 0 0
```

Roots, dono left children aur dono right children ek hi jagah par hain, isliye unke numbers jud jaate hain. Baaki do nodes ka koi saathi nahi, wo waise hi rehte hain.

## Samasya samjho

- Jagah ka matlab root se raasta hai, jaise pehle left phir right.
- Node `0` ka matlab hai us jagah koi node nahi.
- Number 0 wala node ek asli node hai.

> **Note:** Naye nodes banane ki zarurat nahi. Pehle tree ko badalna kaafi hai.

## Hal tak pahuncho

### Example 1: ek akeli branch

Pehla tree sirf root 10 hai, aur doosre me root 1 hai, uska right child 2 aur uska right child 3. Roots se 11 banta hai. Pehle tree me right child nahi hai, to poori branch 2, 3 wahan latak jaati hai. Node 3 ko hum dekhte bhi nahi.

**Kyun ye example?** Isse dikhta hai ki jo branch sirf ek tree me hai wo ek step leti hai, chahe kitni bhi badi ho.

### Brute force

Har node ko L aur R letters ke raaste ki tarah likho, same raaste jodo aur tree dobara banao. Gehre tree me raaste bahut lambe hote hain, to ye crores letters le sakta hai.

### Optimal

Un jodon ka stack rakho jo ek jagah par hain. Ek joda nikalo aur doosre ka number pehle node me jodo. Left side: agar pehle node ka left child nahi hai, to use doosre node ka left child de do, jo 0 bhi ho sakta hai. Warna agar doosre ka bhi hai, to joda push karo. Right side par bhi yahi karo. Ek root khaali ho to seedha doosra root lauta do.

## Code likho

Input padho, `mergeTrees` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-overlay-two-canal-plan-run]]

Time complexity O(min(n, m)) for the merge, O(n + m) with reading and printing hai aur extra space O(min(n, m)) hai.

Aam galti: 20000 nodes ki ek line wale tree par recursion lagana, ya number 0 ko khaali jagah samajhna.

**Do trees par jodon me chalo, aur gayab branch ko poora latka do.**
