## Samasya

**Mills par kaam karte jao, jo bhi shuru hota hai usse pehle button dekho, aur koi cart khula mat chhodo.**

```text
Input
1
{"stop": null, "takes": 2, "mills": [{"name": "Kisan Sugar", "lines": ["sugar 80"], "busy": [7], "sends": []}, {"name": "Shree Dal", "lines": ["toor dal 20", "moong 10"], "busy": [], "sends": ["lost", "ok"]}, {"name": "Godavari Oil", "lines": ["oil 40"], "busy": [5, 5, 5], "sends": []}]}

Output
{"late": [], "report": {"Godavari Oil": "busy", "Kisan Sugar": "confirmed", "Shree Dal": "confirmed"}, "slept_on": 0, "yard": {"Godavari Oil": "free", "Kisan Sugar": "confirmed", "Shree Dal": "confirmed"}}
```

Bina stop ke teeno limits dikhti hain: 7 second ka wait do tukdon mein, khoye hue confirm ke baad doosra confirm, aur teesra busy jawab jo mill ko khatam karta hai.

## Samasya samjho

- Button har write se pehle aur sleep ke har tukde se pehle dekha jaata hai.
- Jo write chal raha hai uska jawab hai, aur wahi jawab sach hai.
- Report mein har mill hai, wo bhi jin tak pahunche hi nahi.

> **Note:** Asli program mein stop signal agent ke bahar rehta hai, kisi table ya file mein, taaki wo tab bhi kaam kare jab model sun nahi raha.

## Hal tak pahuncho

### Example 1: ek cook jise bulaya gaya: naya pan nahi, par purane ke neeche ki gas band

Har kaam 2 second ka, stop 3 par. Open 0 se 2. Line 2 par shuru, 4 par khatam. Ab button dab chuka hai: confirm nahi. Cart khula hai, isliye release karo. Agli mill: not started.

**Kyun ye example?** Stop ek kaam ke beech mein aata hai, aur theek do cheezein bachti hain, ek release aur ek report.

### Brute force

Har mill ko teen states aur ek ghadi wali machine ki tarah chalao. Result wahi hai, par ye case padhta hai, jo asli agent nahi kar sakta.

### Optimal

Teen helpers. `wait` tukdon mein sota hai jab tak button na dabe. `open_cart` zyada se zyada teen baar khatkhatata hai. `one_mill` har call se pehle button dekhkar lines daalta aur confirm karta hai, confirmed jawab ko maanta hai, aur warna release karta hai.

## Code likho

Input padho, `run_orders` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(all actions) per case hai aur extra space O(1) hai.

Aam galti: Timeout ko no samajhna. Stop ke baad aisa order release se cancel ho jaata hai, ya usse pehle dobara bhej diya jaata hai.

**Rukna chhodkar chale jaana nahi hai: rukna aisi haalat mein khatam karna hai jiska naam tum bata sako.**
