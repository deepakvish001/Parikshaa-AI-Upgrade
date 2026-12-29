## Samasya

**Jo list tumhare haath mein hi hil rahi hai, usse poore ho chuke seconds ke saare changes bhejo, aur ruko.**

```text
Input
1
{"limit": 2, "takes": 300, "changes": [{"at": 1200, "lot": "P1", "bags": 40}, {"at": 2500, "lot": "P3", "bags": 15}, {"at": 3700, "lot": "P2", "bags": 60}, {"at": 9100, "lot": "P1", "bags": 10}], "runs": [5000, 20000]}

Output
{"portal": {"P1": 10, "P2": 60, "P3": 15}, "runs": [[[1, "P1", 40], [2, "P3", 15], [3, "P2", 60]], [[9, "P1", 10]]]}
```

`start` 5 hai. Pehla page position (2, P3) par khatam hota hai, aur doosre mein second 3 ka P2 aata hai. Kuch nahi bachta, isliye mark [3, "P2"] hai.

## Samasya samjho

- Jo lot tumhare pahunchne se pehle hat jaaye wo khota nahi: uski nayi row tumhare mark ke baad hai.
- Jis second mein run shuru hui wo abhi khula hai, isliye uski rows intezaar karti hain.

> **Note:** Rows hilti hain isliye row count wale pages lots chhod dete hain: aage se ek row hatti hai to baaki sab ek jagah khisak jaati hain.

## Hal tak pahuncho

### Example 1: 2 ke pages, start second 50

Page mein (48, P7) aur (50, P2) aate hain. Sirf P7 bheja jaata hai, aur mark [48, "P7"] banta hai. 50.9 par P1 bhi badalta hai. Agli run (48, P7) ke baad se shuru hoti hai aur P1 aur P2 dono paati hai.

**Kyun ye example?** Agar mark [50, "P2"] hota, to P1 uske pehle hota aur kho jaata.

### Brute force

Har page ke pal ki poori table banao aur use chhaano. Jawab wahi aata hai, par asli program poori table nahi dekh sakta.

### Optimal

Ghadi padho. Phir mark ke baad ka page maango, `start` se pehle ki rows rakho, unhe bhejo, aur position ko unme se aakhri par le jao. Jab `limit` se kam rows tumhari hon to run khatam, kyunki unke peeche sab kuch baad ka hai. Position return karo.

## Code likho

Input padho, `send_run` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m) per run for m rows received hai aur extra space O(limit) hai.

Aam galti: Padhna khatam hone ke waqt ki ghadi ko agla mark banana. Padhte waqt jo badla, wo us sab ko laangh jaata hai.

**Shuru karne se pehle ant tay karo, aur ginti nahi, position yaad rakho.**
