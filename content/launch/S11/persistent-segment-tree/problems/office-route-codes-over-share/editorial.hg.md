## Samasya

**Har raaste ke liye wo saare codes batao jinka offices me 1/k se zyada hissa hai.**

```text
Input           Output
7 7             1 4
4 4 9 4 9 9 2   1 4
1 1 2 2 3 3     2 4 9
4 5 2           1 9
4 6 2           1 4
4 6 3           1 9
6 7 2           0
7 4 2
5 6 2
5 7 2
```

5 se 7 ke raaste par codes 9 4 4 9 2 hain. Kisi code ke paas 5 me se 3 stamps nahi, to k = 2 par list khaali hai.

## Samasya samjho

- Raaste ka har office ek baar ginta hai, mudne wala office bhi.
- Hissa `1/k` se strictly zyada hona chahiye.
- Zyada se zyada `k - 1` codes layak ho sakte hain.

> **Note:** Sawaalon me tree ke alawa kuch common nahi, to har ek ko lagbhag logarithmic time me hal karna hai.

## Hal tak pahuncho

### Example 1: mudne wala raasta

Office 1 ka code 5 hai, aur uske children 2 aur 3 ke codes 5 aur 8. Raasta 2 se 3 me 2 aur 3 ke versions hain, minus office 1 ek baar aur minus uska khaali parent. Isse do 5 aur ek 8 milte hain, aur k = 2 par sirf 5 paas hota hai.

**Kyun ye example?** Isse dikhta hai ki milne wala office sirf ek baar kyun hatta hai.

### Brute force

Dono siron se milne wale office tak chadho aur gino. 30000 offices ki chain me 15000 sawaal karodon steps banate hain.

### Optimal

Har office ka count tree version parent ke version me uska code jodkar banao. Milne wala office m binary lifting se dhoondo. Raaste ki gintiyan version u plus version v minus version m minus version p[m] hain. Code range ke kisi aadhe me layak code tabhi ho sakta hai jab uski ginti guna k, len se zyada ho. To sirf aise aadhon me utro. Wo alag-alag hain aur har ek me len/k se zyada stamps hain, to kisi level par k se kam bachte hain. Jin leaves tak pahunche wahi jawab hain, badhte kram me.

## Code likho

Input padho, `crowdedCodes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:office-route-codes-over-share-run]]

Time complexity O((n + q · k) log V) hai aur extra space O(n log V) hai.

Aam galti: milne wale office ka version do baar ghatana.

**Descent ko ginti se kaato, to zinda shakhayein k se kam rehti hain.**
