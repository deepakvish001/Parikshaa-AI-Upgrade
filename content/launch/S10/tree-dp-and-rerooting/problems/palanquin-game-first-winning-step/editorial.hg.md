## Samasya

**Har shuru ke gaon ke liye paalki khel ki sabse chhoti jeetne wali pehli chaal batao.**

```text
Input   Output
5       0 1 0 3 0
1 2
2 3
3 4
4 5
```

Paanch gaon ki line me Asha 2 aur 4 se jeetti hai, jahan kisi taraf odd sadkein hain. 1, 3 aur 5 se har raaste me chaalon ki ginti even hai, to wo haarti hai.

## Samasya samjho

- Paalki wapas nahi jaati, to tree par wo start se door hi jaati hai.
- Position is se tay hoti hai ki paalki kahan hai aur kahan se aayi.
- Chaal jeetati hai agar wo haarne wali position tak pahunchaye.

> **Note:** Start fix ho to har position ek gaon aur uska parent hai, isliye gaon ka value uske subtree ka value hai.

## Hal tak pahuncho

### Example 1: ek chhoti sadak ke peeche do raaste

Gaon 1 ko 2 se jodo, aur gaon 2 ko 3 aur 4 se. 1 se ek hi chaal 2 par hai, wahan Bhim leaf 3 par ja kar jeetta hai, to jawab 0. 2 se teeno padosi band raaste hain, to jawab 1. 3 se 2 par jaane par Bhim khel khatam kar deta hai, to jawab 0.

**Kyun ye example?** Isse dikhta hai ki ek hi gaon ek start se jeet deta hai aur doosre se kharab chaal hota hai.

### Brute force

Har start par tree ko root karke leaves se solve karo. Ye `n` baar `n` steps hai, 50000 gaon par billions steps.

### Optimal

Gaon 1 par root karo. Parent se dekhne par gaon jeetne wala hai jab uska koi ek child haarne wala ho. Har gaon ke haarne wale children leaves se gino. Phir upar se neeche chalo. `p` ke child `c` ke liye, `c` ko chhod kar `p` ke haarne wale padosi `total(p)` hain, aur agar `c` khud haarne wala tha to 1 kam. Agar kuch na bache, to `c` se dekhne par `p` haarne wala hai aur `c` ko ek jeetne wali chaal milti hai. Aakhir me har gaon ke padosi ek baar dekho.

## Code likho

Input padho, `firstWinningStep` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:palanquin-game-first-winning-s-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: root wale solution ka parent ka value seedha le lena. Usme wahi child gina ho sakta hai jis par tum khade ho.

**Haan ya na wale niyam ko reroot karne ke liye haan ke peeche ki ginti rakho, taaki ek child hataya ja sake.**
