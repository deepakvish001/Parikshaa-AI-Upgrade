## Samasya

**Har wagon ko uske aakhri status se lane do, aur har wo status report karo jo depot nahi jaanta.**

```text
Input
1
{"lanes": {"ARRIVED": "unload", "MOVING": "wait"}, "events": [{"wagon": "BX-1", "status": "MOVING"}, {"wagon": "BX-2", "status": "MOVING"}, {"wagon": "BX-1", "status": "ARRIVED"}]}

Output
{"lanes": {"BX-1": "unload", "BX-2": "wait"}, "new": []}
```

Sample 1 mein saare word jaane hue hain. `BX-1` ke do event hain, aur baad wala use `unload` mein bhejta hai.

## Samasya samjho

- Jawab ka `lanes` batata hai ki wagon abhi kahan hai, isliye baad wale event pehle walon ko badal dete hain.
- `new` batata hai ki poori raat mein kya hua, isliye wahan se kuch wapas nahi liya jaata.
- Word dhoondne se pehle likhne ka farak saaf kiya jaata hai.

> **Note:** Naye word ki report us insaan tak pahunche jo `lanes` badal sakta hai. Ek phone call ke baad ye word us dict ki ek aur line hai.

## Hal tak pahuncho

### Example 1: do wagon, aur jaana hua word sirf `HELD`

`BX-7` kehta hai `HELD`: lane `wait`. `BX-8` kehta hai `AT PORT`: anjaan, isliye lane `ask`, aur word `BX-8` ke saath note hua. `BX-7` kehta hai `at port`: uski lane bhi `ask` ho gayi, aur word ke ab do wagon hain. `first` `BX-8` hi rehta hai.

**Kyun ye example?** Ek hi event se lane badalti hai aur report badhti hai.

### Brute force

Har wagon ka aakhri event raat ke ant se dhoondo, phir har anjaan word ke liye poori raat dobara dekho. Saaf hai, par har wagon ek aur chakkar maangta hai.

### Optimal

Ek hi baar chalo. Har event mein word saaf karo aur lane likho, jo purani ko badal deti hai. Word anjaan ho to wagon ko us word ke apne dict mein bhi daalo. Dict repeat nahi rakhta aur order yaad rakhta hai, isliye ant mein ginti aur pehla wagon dono mil jaate hain.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(e) per night hai aur extra space O(e) hai.

Aam galti: Event ko ye sochkar chhodna ki "ye kaam ka nahi". Tab wagon apne pichhle status ki lane mein khada dikhta hai, aur mazdoor aisa wagon khaali karne jaate hain jo kahin aur bhej diya gaya.

**Anjaan value insaan ke liye khabar hai, error nahi aur default bhi nahi.**
