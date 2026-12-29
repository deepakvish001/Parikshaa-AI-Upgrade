## Samasya

**Wo sabse chhota type dhoondho jisme aaj raat ke cells aur wo sab aaye jo column aaj rakh sakta hai.**

```text
Input
3
{"column": {"kind": "whole", "digits": 3}, "values": ["1250", "-7", null]}
{"column": {"kind": "whole", "digits": 2}, "values": ["12", "free", "14"]}
{"column": {"kind": "decimal", "digits": 6, "places": 2}, "values": ["12.5", "-3.25"]}

Output
{"digits": 4, "kind": "whole"}
{"kind": "text", "length": 4}
{"digits": 6, "kind": "decimal", "places": 2}
```

Size column ko ek digit zyada milta hai, `free` wala column text banta hai, aur teesra waisa hi rehta hai. 4 ka text `free` ke liye kaafi hai aur `-99` ke liye bhi, jo 2 digits ka sabse lamba number hai.

## Samasya samjho

- `digits` do alag zarooraton ka jod hai, aur dono alag alag badhti hain.
- Number column mein `-` bhi aa sakta hai, isliye uska text digits se lamba hota hai.
- `0417` program ko number lagta hai aur logon ko tray ka code.

> **Note:** Text par jaana values ke liye hamesha safe hai, par sum aur sorting band ho jaate hain. Isliye pehle customer ko batao: shayad `free` ka apna column hona chahiye.

## Hal tak pahuncho

### Example 1: chain banane wale karkhane ka length column

Column decimal hai, 5 digits aur 1 place, yaani point se pehle 4. Aaj raat `7.25` aur `450` aate hain. Pehle ki taraf 4 hi sabse zyada hai, baad mein 2 chahiye. Naya type 6 digits aur 2 places ka hai. `1200.5` ki chain ab bhi aa jaati hai.

**Kyun ye example?** Aaj raat ke sabse bade cell mein sirf 3 digits hain, phir bhi purani 4 ki jagah rehni chahiye.

### Brute force

Jab bhi koi cell na aaye, column ko ek jagah badhao, jab tak sab aa jaayein. Type wahi aata hai, par har kadam par saare cells phir se dekhne padte hain.

### Optimal

Ek baar poocho ki saare cells number hain ya saare date. Number ke liye column ki pehle aur baad ki jagah se shuru karo, aur har cell use badha sake. Baaki sab ke liye us sabse lambe text se shuru karo jo column abhi rakh sakta hai, aur sabse lamba cell lo. Dono mein shuruaat purane type se hai, isliye kuch chhota nahi ho sakta.

## Code likho

Input padho, `widen` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(v) per case hai aur extra space O(v) hai.

Aam galti: Sabse bada `digits` aur sabse bada `places` lena. 6 aur 2 ka column 6 aur 4 ban jaata hai, aur point se pehle sirf 2 jagah bachti hain.

**Shuruaat us se karo jo column aaj rakhta hai, aur har taraf ko alag se bada karo.**
