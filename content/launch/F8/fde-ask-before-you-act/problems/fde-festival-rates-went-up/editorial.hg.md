## Samasya

**Pehle list banao ki kya badlega, phir theek wahi badlaav karo jahan kuch hila na ho.**

```text
Input
1
{"rows": [{"sku": "OIL-1", "group": "oil", "price": 220000}, {"sku": "OIL-2", "group": "oil", "price": 13500}, {"sku": "DAL-1", "group": "dal", "price": 14000}], "rule": {"group": "oil", "percent": 2, "step": 50}, "between": [["set", "OIL-9", "oil", 50000]]}

Output
{"dry": {"biggest": "OIL-1", "changes": [{"new": 224400, "old": 220000, "sku": "OIL-1"}, {"new": 13750, "old": 13500, "sku": "OIL-2"}]}, "early": 0, "real": {"skipped": [], "written": ["OIL-1", "OIL-2"]}, "sheet": {"DAL-1": 14000, "OIL-1": 224400, "OIL-2": 13750, "OIL-9": 50000}}
```

Do tel dikhaye jaate hain, sabse bada badlaav OIL-1 ka. Naya OIL-9 uske baad aaya, isliye real run use nahi chhuta.

## Samasya samjho

- Dry run sirf padhta hai.
- Jis row ka price wahi rahe wo badlaav nahi hai.
- `old` bhi samjhaute ka hissa hai: wo batata hai ki usne kya dekha.

> **Note:** Insaan ko pehle badlaavon ki ginti aur sabse bada badlaav dikhao. "1,140 badlaav" dekhkar ye run turant ruk jaata.

## Hal tak pahuncho

### Example 1: ek darzi jo kaatne se pehle chalk se line kheenchta hai

Prices 100 aur 200, 10 percent, step 1. Dikhaya: 100 se 110, 200 se 220. Phir 200 ko haath se 210 kiya gaya. Real run 110 likhta hai aur doosra skip karta hai.

**Kyun ye example?** Rule dobara lagane par 231 aata, ek price jiske liye kisi ne haan nahi ki thi.

### Brute force

Exact price ke dono taraf ke multiples lo, paas wala rakho, aur har badlaav ko baaki sab se milao. Slow hai, par har rule saaf dikhta hai.

### Optimal

Dry run rows par ek chakkar lagata hai, rounding poore numbers se. Real run dikhayi gayi list par chalta hai, price ko `old` se milata hai, aur `new` likhta hai ya skip karta hai.

## Code likho

Input padho, `dry_run` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case hai aur extra space O(n) hai.

Aam galti: Ek hi function do baar chalana, ek baar "write" flag ke saath. Beech mein sheet hil chuki hai, isliye doosra run wo karta hai jo kisi ne nahi dekha.

**Jo dikhaya gaya wahi hota hai, warna kuch nahi hota.**
