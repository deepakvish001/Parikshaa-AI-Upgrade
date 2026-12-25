## Samasya

**Pehle `k` achhe scores kaise chunein aur log mein wahi kaam likhein jo lazy pipeline karti hai?**

```text
Input            Output
5 2              see 40, see 75, call 75, see 30, see 90, call 90
40 75 30 90 80   picked: 75 90
1 70 2           see 40, see 75, see 30, see 90, see 80, call 75, call 80
2 70 2           picked: 75 80
```

Pehle audition mein 40 dekha aur chhoda, 75 dekha aur call kiya, 30 dekha aur chhoda, 90 dekha aur call kiya. Do call ho gaye, isliye 80 se pehle flow ruk jaata hai.

## Samasya samjho

- `see` tab likha jaata hai jab score pipeline mein aata hai, `call` tab jab wo test pass kar chuka ho.
- Log ka order bhi answer ka hissa hai, sirf chune hue scores nahi.

> **Note:** kind 2 mein saari `see` entries pehle aati hain.

## Hal tak pahuncho

### Example 1: jaldi rukna

Line `5 8 6` lo, `low = 6` aur `k = 1`. Kind 1: `see 5`, phir `see 8`, `call 8`, aur flow ruk jaata hai; 6 dekha hi nahi jaata. Kind 2: `see 5`, `see 8`, `see 6`, kyunki sorting ko sab chahiye. Phir 5 fail, 6 pass, `call 6`, stop.

**Kyun ye example?** ek hi sawaal dono kinds mein alag log aur alag pick deta hai.

### Brute force

`break` wala `for` loop ye kaam kar deta hai: `see` likho, test karo, `call` likho, gino. Yahan ye sahi aur tez hai. Stream wahi baat steps ki list mein kehta hai, aur tumhe pata hona chahiye ki har step kab chalta hai.

### Optimal

Stream lazy hota hai. Jab tak `collect` na maange, kuch nahi hota. Phir ek element saare steps se guzarta hai, tab agla liya jaata hai. `peek` log likhta hai, `filter` pass hone wale scores rakhta hai, doosra `peek` call log karta hai aur `limit` source ko rukne ko kehta hai. `sorted` alag hai: sab dekhe bina wo sabse chhota score aage nahi bhej sakta, isliye pehla `peek` poori line par pehle chal jaata hai.

## Code likho

Input padho, `audition` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n log n) hai aur extra space O(q * n) hai.

Aam galti: `limit` ko `filter` se pehle lagana, jisse sirf pehle `k` actors dekhe jaate hain, jabki `k` call hone tak dekhna tha.

**Steps element by element chalte hain, aur sirf `sorted` flow ko rokta hai.**
