## Samasya

**Wo saari windows nikalo jinme alag ghadi wale do offices dono khule hain aur busy nahi.**

```text
Input
1
{"offices": [{"offset": "+05:30", "opens": "10:00", "closes": "18:00", "off": ["Sat", "Sun"], "holidays": [], "busy": [{"from": "2026-03-12 12:00", "to": "2026-03-12 13:30", "state": "fixed"}, {"from": "2026-03-12 15:00", "to": "2026-03-12 16:00", "state": "cancelled"}]}, {"offset": "+04:00", "opens": "08:00", "closes": "16:00", "off": ["Fri", "Sat"], "holidays": [], "busy": [{"from": "2026-03-12 09:00", "to": "2026-03-12 10:00", "state": "maybe"}]}], "first": "2026-03-12", "last": "2026-03-15", "need": 45}

Output
[["2026-03-12 08:00", "2026-03-12 12:00"]]
```

Sample 1 mein sirf Thursday dono ka working day hai. Busy times ke baad teen common tukde bachte hain, aur unme se sirf 08:00 se 12:00 UTC wala 45 minute ka hai.

## Samasya samjho

- Din chhutti ka hai ya nahi, ye local date ka sawaal hai.
- `-03:30` mein minus poore offset ka hai.
- `maybe` office ko busy rakhta hai, `cancelled` nahi.

> **Note:** Ms. Shirin se poocho ki Pune mein 13:00 lunch hai kya. Agar haan, to wo har din ki ek aur busy entry hai, naya rule nahi.

## Hal tak pahuncho

### Example 1: 9 se 12 ki workshop, jiske andar 9:30 se 10 ki ek call hai

Pehle 9 se free. Workshop use 12 par le jaati hai. Call 10 par khatam hoti hai, jo 12 se pehle hai, isliye kuch nahi hilta. Office 12 se free hai. 10 lete to workshop ke beech mein do ghante de dete.

**Kyun ye example?** Asli teams ke calendar entries ke andar entries se bhare hote hain.

### Brute force

UTC ki line par har office ka har free minute mark karo, jo dono mein hain wo rakho, aur lagataar hisse padho. Bharosa karna aasaan hai, par do hafte mein har office ke 20160 minutes hain.

### Optimal

Har local working day par sorted busy entries mein us time ke saath chalo jahan se office free hai. Har gap ek free hissa hai; offset ghatao. Dono lists sorted hain. Dono ka pehla hissa milao, common part kaafi lamba ho to likho, aur jo pehle khatam ho use chhodo.

## Code likho

Input padho, `common_windows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(b log b + d · b) for d dates and b busy entries hai aur extra space O(d + b) hai.

Aam galti: Pehle UTC mein badalna aur baad mein weekday poochhna. Ek office ki shaam ko UTC mein date doosri ho chuki hoti hai.

**Local baatein local time mein tay karo, compare UTC mein karo, aur free time ko kabhi peeche mat jaane do.**
