## Samasya

**Har stall ke liye, us tak pahunchne wale nalon mein sabse paas wala kaunsa hai?**

```text
Input     Output
1         0 1
2 2       1 4
0 0
10 0
1 0 5
12 0 20
```

Sample 1 mein stall 0 nal 0 ke paas doori 1 par hai. Stall 1 nal 0 se 9 door hai, uske 5 wale pipe se zyada, isliye sirf nal 1 gina jaata hai, doori ka square 4.

## Samasya samjho

- Har nal ki apni limit hai, isliye limit columns ki cheez hai.
- Jo nal pahunchta nahi wo minimum mein hissa na le.

> **Note:** `d2 <= r * r` compare karo; dono taraf poore numbers hain aur square root ki zarurat nahi.

## Hal tak pahuncho

### Example 1: paas ka nal, chhota pipe

Stall ko origin par rakho, nal 0 do kadam door 1 wale pipe ke saath, aur nal 1 paanch kadam door 6 wale pipe ke saath. Table ki row `4, 25` hai. Limits ke square `1, 36` hain. Sirf doosri entry pass hoti hai, to row ek bahut bada number aur 25 ban jaati hai, aur `argmin` nal 1 chunta hai.

**Kyun ye example?** pehle sabse paas wala chun kar baad mein jaanchte to jawab hota ki koi nal kaam ka nahi.

### Brute force

Har stall ke liye har nal par loop chalao, na pahunchne walon ko chhodo, aur sabse chhota doori ka square rakho. Strict `<` tie par pehla index bachata hai.

### Optimal

`int64` mein badal kar `stalls[:, np.newaxis, :]` se `taps` ghatao, square karo aur axis 2 par sum lo. `reach * reach` columns par broadcast hota hai. Jahan pipe chhota hai wahan `np.where` sabse bada `int64` rakhta hai. Phir axis 1 par `argmin` aur `min` chalte hain, aur barabar values mein `argmin` pehla index deta hai. Jis row ka minimum abhi bhi wo bada number hai use `-1 -1` milta hai.

## Code likho

Input padho, `nearest_tap` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(t * m * n) hai aur extra space O(m * n) hai.

Aam galti: coordinates ko `int32` mein chhod dena, jahan do billion se bada square wrap hokar galat number ban jaata hai.

**Jo allowed nahi use minimum lene se pehle hatao, baad mein nahi.**
