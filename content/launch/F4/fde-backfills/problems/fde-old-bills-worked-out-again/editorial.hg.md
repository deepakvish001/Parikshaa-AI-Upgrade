## Samasya

**Dikhao ki program har purana bill dohra sakta hai, aur tabhi batao ki naya order kya badalta hai.**

```text
Input
1
{"orders": [{"signed": "2024-03-20", "from": "2024-04-01", "fixed": 5000, "slabs": [[50, 300], [null, 500]]}, {"signed": "2025-03-18", "from": "2025-04-01", "fixed": 6000, "slabs": [[50, 320], [null, 540]]}], "bills": [{"id": "C1", "read_on": "2025-03-28", "printed_on": "2025-03-30", "units": 70, "amount": 30000}, {"id": "C2", "read_on": "2025-04-28", "printed_on": "2025-04-30", "units": 70, "amount": 30000}]}

Output
[{"due": 0, "id": "C1"}, {"due": "check", "id": "C2"}]
```

Sample 1 ka C1 wahi nikalta hai jo chhapa tha, aur waisa hi rehta hai. C2 waisa nahi nikalta, isliye wo kisi insaan ko diya jaata hai aur uska amount nahi banta.

## Samasya samjho

- Reading ka din prices chunta hai; chhapne ka din batata hai ki kaunse orders pata the.
- "Tab" aur "ab" dono ek hi function hain, bas orders ki list alag hai.
- `"check"` customer ko aise charge se bachata hai jo purani galti par tika ho.

> **Note:** `"check"` wale bills ki ginti pehla number hai jo finance head ko dikhana chahiye.

## Hal tak pahuncho

### Example 1: ek bill, ek der se aaya order

Order A, 1 January ko signed aur usi din se laagu: 10 paise unit. Order B, 5 March ko signed, 1 February se laagu: 12 paise. 20 February ko padha aur 25 February ko chhapa bill 100 units ka hai aur 1000 kehta hai. Tab: sirf A signed tha, 1000, jaisa chhapa. Ab: 20 February ko B laagu hai, 1200. Due: 200.

**Kyun ye example?** Der se aaya order naye amount mein ginta hai, par saboot mein nahi ginna chahiye.

### Brute force

Orders sort karo aur jo lag sakta hai wo pehle wale ki jagah leta jaaye; phir ek ek unit ka daam jodo. Is par bharosa aasaan hai, par 20,000 units matlab ek bill ke 20,000 kadam.

### Optimal

Reading ke din laagu orders rakho aur `from` aur `signed` ka sabse bada pair lo. Har slab ke andar ki units ko uske price se guna karke jodo. Chhapte waqt pata orders ke saath karo, milao, aur saare orders ke saath phir karo.

## Code likho

Input padho, `go_over` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(o + s) per bill, s slabs hai aur extra space O(o) hai.

Aam galti: Saboot ke liye aaj ki order list lena. Tab June wale order se jude saare bills galat chhape lagte hain, aur report bekaar ho jaati hai.

**Beete hue ko dobara chalane ke liye ye bhi chahiye ki kya sach tha, aur ye bhi ki kya pata tha.**
