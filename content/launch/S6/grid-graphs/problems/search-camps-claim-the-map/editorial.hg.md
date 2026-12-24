## Samasya

**Har camp ki party ke claim kiye squares ginna jab parties alag minute par nikalein.**

```text
Input    Output
1 6 2    3 3
......
1 5 2
1 1 0
```

Camp 2 left se har minute ek square failta hai. Minute 2 par camp 1 square 5 par aata hai aur right ke teen squares le leta hai.

## Samasya samjho

- Camp number input me uski jagah hai, nikalne ka kram nahi.
- Square ek hi baar claim hota hai, sabse pehle pahunchne wale se.
- Chattaan har party ko rokti hai, to kuch zameen bina claim ke reh sakti hai.

> **Note:** Nikalne ke minute ek billion tak ho sakte hain, isliye har minute tick karne wali ghadi bahut slow hogi.

## Hal tak pahuncho

### Example 1: chalti party aur nayi party ka tie

`....` lo, camp 1 square 2 par minute 1 se, aur camp 2 square 1 par minute 0 se. Minute 1 par camp 2 square 2 par theek tab pahunchta hai jab camp 1 wahan se nikalta hai. Camp 1 ka number chhota hai, to wo jeetta hai aur phir squares 3 aur 4 bhi leta hai. Counts 3 aur 1 hain.

**Kyun ye example?** Raaste wali party pehle process hoti hai, phir bhi use tie haarna hai.

### Brute force

Har camp se alag search karo aur har square par sabse chhota (minute, camp number) pair rakho. 10000 camps ho to ye ek billion steps tak hai.

### Optimal

Pichhle minute me claim hue squares ko frontier rakho. Ghadi ek aage badhao, ya frontier khaali ho to seedha agle start par kood jao. Pehle frontier ko free zameen me failao, phir abhi nikalne wale camps jodo. Isi minute claim hue square par chhota camp number aaye to owner badal do. Aakhir me owners gino. Har square ek hi baar frontier me aata hai.

## Code likho

Input padho, `claimedSquares` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:search-camps-claim-the-map-run]]

Time complexity O(n · m + k log k) hai aur extra space O(n · m + k) hai.

Aam galti: us minute me jisne pehle likha use hi rakhna, jisse queue ka kram camp number ko hara deta hai.

**Der se jaagne wale sources ke liye ek ghadi aur ek frontier kaafi hai.**
