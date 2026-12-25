## Samasya

**Trials aise chuno ki har actor aur har dress apni ginti tak pahunche, total minute sabse kam.**

```text
Input   Output
3 3     10
1 1 1
1 1 2
1 4 5
3 2 6
7 8 2
```

Dress 3 ko do actors chahiye aur baaki sabko ek. Diagonal ke teen saste trials aur dress 3 ka ek aur, total 10.

## Samasya samjho

- Ek trial ek actor aur ek dress dono ke liye gina jaata hai.
- Niyam minimum hain, to extra trials allowed hain par time lagta hai.
- Koi ginti doosri side se badi ho to naamumkin hai.

> **Note:** Actor aur dress dono ki madad karne wala trial aksar ek ek side wale do saste trials se behtar hota hai.

## Hal tak pahuncho

### Example 1: ek lubhaavna free trial

Do actors aur do dresses, sabko ek chahiye. Actor 1 ke times 0, 1 hain aur actor 2 ke 1, 100. Free jodi pehle lene par 100 wali jodi bachti hai. Do cross wali jodiyan total 2 me hoti hain. Flow unhe dhoondh leta hai kyunki baad wala path free jodi cancel kar sakta hai.

**Kyun ye example?** Sabse sasta akela trial best set me nahi hai, isliye choices palatni padti hain.

### Brute force

Trials ka har set try karo aur saari counts check karo. 225 jodiyon par ye pahunch se bahar hai.

### Optimal

Source ko actor i se capacity a[i] par cost minus ek bada B aur baaki m - a[i] par cost 0 se jodo. Har dress se sink tak b[j] aur n - b[j] ke saath yahi karo. Actor se dress edges capacity 1 aur cost w ki. Path cost negative ho tab tak augment karo. Har duty unit ki value trials ke kisi bhi total se badi hai, to saari duties bhar jaati hain. B guna a aur b ka total wapas jod do.

## Code likho

Input padho, `cheapestTrials` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:costume-trials-for-actors-and-run]]

Time complexity O((n·m)² · (n + m)) hai aur extra space O(n·m) hai.

Aam galti: pehle shared trials dhoondh kar freeze kar dena aur phir baaki bharna.

**Lower bound huge bonus wali edge ban jaata hai, aur jab kuch faayde ka na rahe to flow ruk jaata hai.**
