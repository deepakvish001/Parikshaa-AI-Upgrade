## Samasya

**Har raid ke baad un cells ko gino jahan qaidi abhi ho sakta hai.**

```text
Input    Output
10 4     6 4 2 9
1 4 7
2 1 4
3 8 10
9 5 5
```

Pehli raid cells 4 se 7 hata deti hai. Minute 2 tak wo us block ke dono siron me ek ek cell andar ja sakta hai, aur doosri raid bache hue hisse ko chhooti hai.

## Samasya samjho

- Raid ke minute strictly badhte hain.
- Wo ruk sakta hai ya ek cell chal sakta hai.
- Surang ke siron se koi andar nahi aata.

> **Note:** `w` aur minute dono 10^9 tak hain, to cells ya minutes ka array ban hi nahi sakta.

## Hal tak pahuncho

### Example 1: beech me ek block

`w = 10` lo aur minute 1 par cells 3 se 7 ki raid, 5 cells bachte hain. Minute 2 par block 4 se 6 hai. Tab cell 8 par raid use chhooti nahi, to blocks 4 se 6 aur 8 hain, aur 6 cells possible hain.

**Kyun ye example?** Isme block sikudta dikhta hai aur uske paas ek cell ke gap par naya block.

### Brute force

Har cell ke liye haan ya naa rakho aur minute dar minute chalo. Kharcha `w` guna aakhri minute hai.

### Optimal

Namumkin cells ke baare me socho. Raid ke bina block har us side se har minute ek cell khota hai jo deewar nahi. Raid ek block jodti hai; jo block overlap kare ya chhue wo usme mil jaata hai. Blocks ke beech ke gap sirf badhte hain, to wo khud kabhi nahi milte aur unka kram wahi rehta hai. Left end ko `a + now` aur right end ko `b - now` likho; `a` aur `b` kabhi nahi badalte. Tab kul lambai `base - rate * now` hai. Heap me har block ke gayab hone ka minute rakho. Har raid ek block jodti hai aur har block ek hi baar hatta hai.

## Code likho

Input padho, `hidingPlaces` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:raids-on-the-long-tunnel-run]]

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: do chhoone wale blocks ko alag chhodna. Baad me dono sikudte hain aur unke beech ek aisa hole banta hai jo tha hi nahi.

**Wo store karo jo time se nahi badalta, aur umar ka hisaab formula ko karne do.**
