## Samasya

**Test se pehle likhe vaade check karo aur har toote hue ka naam batao.**

```text
Input
1
{"results": {"late": {"of": 200, "old": 170, "new": 189}, "unsafe_food": {"of": 20, "old": 20, "new": 19}, "cold": {"of": 50, "old": 45, "new": 40}}, "gates": [{"kind": "all", "floor": 85}, {"kind": "unsafe_food", "floor": 95, "drop": 0}, {"kind": "each", "drop": 5}]}

Output
{"failed": [["unsafe_food", "drop"], ["cold", "drop"]], "go": false}
```

Unsafe food apne floor tak theek pahunchta hai aur phir bhi fail hota hai, kyunki wo 5 point gira aur girna allowed nahi. Cold ko aam gate pakadta hai.

## Samasya samjho

- Floor sirf naye version ki baat karta hai, drop use purane se compare karta hai.
- `"each"` un kinds ke liye hai jinka naam kisi ko yaad nahi aaya.
- `"missing"` rukne ki wajah hai: result na hona achha result nahi hai.

> **Note:** Pehla number dekhne se pehle customer ke saath gates likhkar tay karo. Baad mein har line ko thoda neeche karne ki daleel mil jaati hai.

## Hal tak pahuncho

### Example 1: 95 ka floor

200 mein se 189 sahi. 189 · 100 matlab 18,900 aur 95 · 200 matlab 19,000, isliye floor poora nahi. 190 par dono taraf 19,000 hai aur poora ho jaata hai.

**Kyun ye example?** Kuch divide nahi hua, isliye kuch round nahi karna pada.

### Brute force

Har ginti ko exact fraction banao aur har naam ke liye gates ki list dekho. Jawab wahi aata hai, kaam zyada hota hai.

### Optimal

Total ek baar jodo aur jin naamon ka gate hai unhe ikattha karo. Har gate ke liye un kinds ki list banao jinki wo baat karta hai: ek, total, ya saare bina naam wale order mein. Phir har ek par wahi teen check chalte hain, poore numbers mein.

## Code likho

Input padho, `may_it_go` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(g + k log k) per case hai aur extra space O(k) hai.

Aam galti: Missing kind ko paas hone dena, kyunki results par chalne wala loop use dekhta hi nahi. Sabse khatarnaak kind aksar wahi rare kind hoti hai jo test set bhool gaya.

**Vaadon par chalo, results par nahi.**
