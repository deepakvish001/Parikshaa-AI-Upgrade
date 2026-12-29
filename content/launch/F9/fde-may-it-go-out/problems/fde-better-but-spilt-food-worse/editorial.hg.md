## Samasya

**Wo complaint kinds dhoondo jinke liye naya sorter kharab hai, chahe kul milakar wo behtar ho.**

```text
Input
1
[{"kind": "late", "old_ok": false, "new_ok": true}, {"kind": "late", "old_ok": false, "new_ok": true}, {"kind": "late", "old_ok": true, "new_ok": true}, {"kind": "spilt", "old_ok": true, "new_ok": false}, {"kind": "spilt", "old_ok": true, "new_ok": true}]

Output
{"new": 4, "of": 5, "old": 3, "overall": "better", "worse_kinds": [["spilt", 1, 2]]}
```

Late complaints mein do ka fayda hua aur spilt ne apni do mein se ek khoyi, isliye total behtar hai aur phir bhi ek kind ka naam aata hai.

## Samasya samjho

- Total ek mean hai jisme badi kinds sabse zor se bolti hain.
- `lost` ek farq hai: kind mein jo sudhra wo bigde hue ki bharpaai karta hai.
- Order hisse se chalta hai, kyunki 8 complaints wali kind aur 800 wali kind compare honi chahiye.

> **Note:** Kaunsa nuksaan chalega, ye customer tay karega. List le jao, aur akele mat maan lo ki gira hua khaana chhoti baat hai.

## Hal tak pahuncho

### Example 1: do queues

Late mein 8 complaints hain aur wo 8 sahi se 6 par girti hai. Spilt mein 2 hain aur wo 2 se 1 par girti hai. Late ne 8 mein se 2 khoyi, ek chauthai; spilt ne 2 mein se 1, aadha. Spilt pehle aati hai jabki usne kam complaints khoyi.

**Kyun ye example?** Ye dikhata hai ki order hissa kyun tay karta hai.

### Brute force

Kinds ikattha karo aur har ek ke liye saari rows par phir se gino. 1000 rows aur das kinds par ye das chakkar hain; sahi hai, bas dohraaya hua.

### Optimal

Har kind ke teen counters rakho aur ek chakkar mein bharo. Total in counters ka jod hai. Jin kinds ke sahi jawab pehle se kam hain unhe rakho, aur khoye hisse se, phir naam se sort karo.

## Code likho

Input padho, `who_lost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + k log k) per case hai aur extra space O(k) hai.

Aam galti: Kinds ko tabhi dekhna jab total gira ho. Nuksaan wala case theek ulta hai: total badhta hai aur koi dekhta nahi.

**Mean kabhi us kind ke bina mat batao jisne uski keemat chukaayi.**
