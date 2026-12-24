## Samasya

**Sabse chhoti daily limit batao jisse tour d dino ke andar poora ho.**

```text
Input      Output
4 2 4      18
8 6 10 4
```

Limit 18 par riders din 1 me 8 aur 6 chalte hain, phir din 2 me 4 km loop, 10 aur 4. Limit 17 par aakhri stretch din 3 me chala jaata hai.

## Samasya samjho

- Stretches ka order tay hai.
- Loop pehle din ko chhodkar har din ginta hai.
- `d` se kam din bhi chalte hain.

> **Note:** Zyada din lena hamesha faayde ka nahi, kyunki har naya din `w` km leta hai.

## Hal tak pahuncho

### Example 1: beech me lamba stretch wala tour

Stretches 3, 7, 2, do din aur w = 2 lo. Limit 9 par din 1 me 3, din 2 me 2 + 7 = 9, aur aakhri stretch ko din 3 chahiye. Limit 10 par din 1 me 3 + 7 aur din 2 me 2 + 2 = 4. To 10 chalti hai.

**Kyun ye example?** Isme dikhta hai ki loop baad ke din ki jagah kha jaata hai aur jawab upar chala jaata hai.

### Brute force

Stretches ke beech cut points ka har set try karo. Ye 2 ki power n − 1 sets hain, kuch darjan stretches ke baad namumkin.

### Optimal

Badi limit kabhi nuksaan nahi karti, to chalne wali limits upar ek block banati hain. Tay limit par har din jitna ho sake chalo: pehle rukne se faayda nahi, kyunki agle din loop utna hi hai. Din gino, aur agar loop aur ek stretch hi limit se bade hon to limit reject karo. Sabse lambe stretch aur total ke beech binary search karo.

## Code likho

Input padho, `smallestLimit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cycling-tour-shortest-day-limi-run]]

Time complexity O(n log S), S = sum of all stretches hai aur extra space O(1) hai.

Aam galti: pehle din par bhi loop jodna, ya total ko 32-bit number me rakhna.

**Jab guess jaldi check ho sake aur bade guess valid rahen, to jawab par search karo.**
