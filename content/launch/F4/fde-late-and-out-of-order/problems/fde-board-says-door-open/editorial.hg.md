## Samasya

**Har truck ke liye bhejne wale ke apne numbers se sabse naya message dikhao, aur unhe gino jo itni der se aaye ki kaam ke nahi rahe.**

```text
Input
1
{"messages": [{"truck": "KA-51", "boot": 3, "n": 41, "door": "open", "temp": -14}, {"truck": "KA-51", "boot": 3, "n": 43, "door": "shut", "temp": -17}, {"truck": "TN-07", "boot": 0, "n": 8, "door": "shut", "temp": -18}, {"truck": "KA-51", "boot": 3, "n": 42, "door": "open", "temp": -12}]}

Output
{"KA-51": {"door": "shut", "late": 1, "temp": -17}, "TN-07": {"door": "shut", "late": 0, "temp": -18}}
```

KA-51 ke messages 41, 43 aur 42 is kram mein pahunchte hain. 43 ke baad board sahi hai, isliye 42 use nahi chhoo sakta. Wo `late` mein ginta hai.

## Samasya samjho

- Pahunchne ka kram ye batata hai ki networks kaise chale, ye nahi ki truck mein kya hua.
- `boot` aur `n` milkar version hain; akela `n` nahi, kyunki wo phir se shuru hota hai.
- `temp` jaisa hai waisa lo. Sabse naye message mein value na hona bhi khabar hai: sensor chup hai.

> **Note:** Kai teams pehle time stamp se sort karti hain. Ye tab tak chalta hai jab tak kisi ek box ki ghadi galat na ho. Bhejne wale ke counter mein ye dikkat nahi hoti.

## Hal tak pahuncho

### Example 1: bandargah ke gate par machhli ki van

Van (1, 7) open bhejti hai, phir (1, 9) shut, aur ant mein (1, 8) open pahunchta hai. Pair (1, 8), (1, 9) se chhota hai, isliye board shut rehta hai aur `late` 1 hota hai. Restart ke baad (2, 1) aata hai, jo dono se bada hai.

**Kyun ye example?** Isme teeno haalat ek saath dikhti hain: naya, late, aur restart ke baad naya.

### Brute force

Har truck ke messages jama karo, version se sort karo, aur aakhri lo. Darwaza sahi aata hai, par board ko poori list ka intezaar karna padta hai, jabki guard use abhi dekh raha hai.

### Optimal

Har truck jo dikha raha hai wo rakho, aur wo pair `(boot, n)` bhi jisse wo aaya. Message tabhi andar jaaye jab uska pair bada ho. Warna `late` mein ek jodo. Har message ek hi baar dekha jaata hai.

## Code likho

Input padho, `board` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case hai aur extra space O(m) for m trucks hai.

Aam galti: Har message seedhe board par likh dena, ye soch kar ki "jo aakhir mein aaya wahi latest hai". Office ke network par har test mein chalta hai, sadak par toot jaata hai.

**Jo aakhir mein pahuncha, wo aakhir mein hua ho ye zaroori nahi, isliye likhne se pehle version milao.**
