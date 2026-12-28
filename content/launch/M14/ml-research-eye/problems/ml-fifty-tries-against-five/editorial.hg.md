## Samasya

**Har taraf ke `b` random trials ka average best nikaalo, aur wo pehle barabar budgets jin par hamara model aage hai aur peeche hai.**

```text
Input                     Output
1                         73.333333 72.000000 2 1
4 2 0 2 2
50.00 60.00 90.00 50.00
70.00 72.00
```

Ours ki ek koshish ka average 62.5 hai, saamne 71. Do alag koshishon ke best ka average 73.33 hai, saamne 72, isliye budget 2 par order palat jaata hai.

## Samasya samjho

- Budget dono ke liye same hai, logs ki length kuch bhi ho.
- `again` batata hai ki trial do baar uth sakta hai ya nahi.
- Do budgets poochhe hain, kyunki aage hona kai baar badal sakta hai.

> **Note:** Sthir model chhote budget par jeetta hai, kuch bahut achhi settings wala model bade budget par. Koi report galat nahi, bas adhoori hai.

## Hal tak pahuncho

### Example 1: teen trials, do uthaye

Scores 10, 40, 70, do alag trials. Best teen mein se ek jode mein zyada se zyada 40 hai, aur sirf 10 kabhi nahi. To 10, 40, 70 ke chances 0, 1/3, 2/3 hain aur average 60. Trial dobara aa sake to chances 1/9, 3/9, 5/9 hain aur average 53.33.

**Kyun ye example?** Isse unhi teen numbers par uthane ke dono tareeke dikhte hain.

### Brute force

Har draw likho. 50 trials aur budget 5 par hi 2 million sets hain, aur budget 20 par bahut zyada.

### Optimal

Sort karo, aur $F_b(i)$ ko ye chance maano ki saare `b` draws neeche ke `i` mein hain. Shuru mein wo $i/n$ hai. Agla draw use $i/n$ se multiply karta hai, ya trials alag hone chahiye to $(i-b)/(n-b)$ se. `F` ke differences ko sorted scores se multiply karke jodo to $E(b)$ milta hai. Ek hi chakkar mein saare budgets aa jaate hain.

## Code likho

Input padho, `fair_tuning` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + m) (log n + top)) hai aur extra space O(n + m) hai.

Aam galti: Palatne ki jagah ko range aadhi karke dhoondhna. Gap ka sign sirf ek baar badle, ye zaroori nahi.

**Do bests ko kabhi mat milao jab tak ye na dekho ki unke peeche kitni koshishein hain.**
