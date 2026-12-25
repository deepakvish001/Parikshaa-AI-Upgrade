## Samasya

**Ek hi function `fee` ek, do, teen ya chaar bhare boxes wali slip kaise le?**

```text
Input   Output
2       2970
1 2     990
2 2 1   3960
```

Class 2 ki tuition 590 mahina hai. Pehli slip par sirf class hai, to call `fee(2)` hai: 3 mahine, concession nahi, bus 400, yaani 2970. Doosri slip par 1 mahina likha hai, yaani 990. Total 3960.

## Samasya samjho

- `k` batata hai ki kitne boxes bhare hain; boxes hamesha left se bhare jaate hain.
- Likha hua bus charge `0` waisa hi use hota hai.

> **Note:** concession sirf tuition par hai aur ek mahine ke liye round hota hai.

## Hal tak pahuncho

### Example 1: concession wali slip

`3 4 2 7` lo: class 4, 2 mahine, 7 per cent. Tuition 680 hai aur uska 7 per cent 47.6 hai, neeche round karke 47. Bus likhi nahi hai, to 400. Ek mahina 680 - 47 + 400 = 1033 ka hai, aur do mahine 2066 ke.

**Kyun ye example?** isme default bhi lagta hai aur rounding bhi.

### Brute force

Chaar functions ya formula ki chaar copies likho, boxes ki har ginti ke liye ek. Chalta hai, par formula badle to chaar jagah badalna padta hai, aur ek chhooti copy usi bachche ki alag fee bata degi.

### Optimal

Default values header mein likho: `months = 3`, `percent = 0`, `bus = 400`. Call mein arguments kam hon to compiler right side se bache defaults lagata hai, isliye sirf peeche wale parameters chhode ja sakte hain. Body mein tuition nikaalo, ek mahine ke liye `tuition * percent / 100` integer division se lo, aur mahine ke amount ko `months` se guna karo. Sabse bada total `long long` ke andar aaram se aata hai.

## Code likho

Input padho, `fee` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: percentage ko saare mahino ke poore bill par lagana, jisse rounding sirf ek baar hoti hai aur kuch rupaye ka farak aata hai.

**Default argument se ek function kai tarah ki calls ka kaam karta hai.**
