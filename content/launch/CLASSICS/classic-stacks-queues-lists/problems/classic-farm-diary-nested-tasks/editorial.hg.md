## Samasya

**Work codes us order me print karo jisme har side list apne owner ke theek baad aaye.**

```text
Input               Output
6                   10 20 40 50 60 30
10 20 30 40 50 60
2 3 0 5 0 0
0 4 0 0 6 0
```

Entry 1 se 10 aur entry 2 se 20 milta hai. Entry 2 ki side list hai, to aage 40 aur 50 aate hain, phir entry 5 ki side list se 60, aur uske baad hi 30.

## Samasya samjho

- `after[i]` usi list me rehta hai, aur `side[i]` ek level neeche jaata hai.
- Link `0` ka matlab wahan kuch nahi hai.
- Entries ke number order me nahi hain, to links ko follow karna padega.

> **Note:** Side lists utni gehri ho sakti hain jitni entries hain, to seedhi recursion me stack khatam ho sakta hai.

## Hal tak pahuncho

### Example 1: side lists ke do level

Entry 1 lo jiski side entry 2 aur after entry 3 hai, aur entry 2 ko side entry 4 aur after entry 5 do. Hum 1 likhte hain aur 3 save karte hain. Phir 2 likhte hain aur 5 save karte hain. 4 likhne par uski list khatam, to 5 pop hota hai. 5 ke baad 3 pop hota hai.

**Kyun ye example?** Do entries ek saath intezaar karti hain, aur unhe ulte order me wapas aana hai. Isliye stack theek baithta hai.

### Brute force

Main list likho, phir aisi entry dhoondo jiski side list abhi nahi daali, use daalo, aur shuru se phir dhoondo. 50000 entries par ye ek billion se zyada steps le sakta hai.

### Optimal

Links par ek ek entry aage badho. Side list ho to after entry ko stack me push karo aur side list me utro. Warna after entry par jao. Wo bhi na ho to aakhri saved entry pop karo. Har entry ek hi baar visit hoti hai. Interviewer phir print ki jagah links hi badalne ko keh sakta hai.

## Code likho

Input padho, `flattenDiary` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-farm-diary-nested-task-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: wapas aane ki jagah ek hi variable me rakhna. Ek level par chalta hai, par nested side lists me bahar wali list kho jaati hai.

**Pehle gehrai me jao, aur wapsi ka rasta stack par rakho.**
