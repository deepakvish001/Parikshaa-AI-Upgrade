## Samasya

**Kai walks ke liye har k-wen connected meter ki readings ka total nikalo, jabki meters cut hote, connect hote aur dobara padhe jaate hain.**

```text
Input         Output
6 6 2         9
5 3 8 2 7 4   15
3 1 6         17
1 2 0
3 1 6
2 3 10
3 1 5
1 6 0
```

Pehli walk me chhe ke chhe meters ginte hain, to 2nd, 4th aur 6th se 3 + 2 + 4 = 9. Meter 2 cut karne par baad ka har meter ek jagah aage khisakta hai, aur audit wale meters 8 aur 7 ho jaate hain.

## Samasya samjho

- Walk ki ginti `l` se shuru hoti hai, gali ke pehle meter se nahi.
- Cut meter na gina jaata hai, na uska audit hota hai.
- Nayi reading cut meter ko connect nahi karti.

> **Note:** Ek cut uske baad ke har meter ka rank badal deta hai, isliye rank ko meter ke saath store nahi kar sakte.

## Hal tak pahuncho

### Example 1: do blocks ka jodna

k = 3 lo, left block me 4 chalu meters hain aur right block ki readings 2, 6, 5 hain. Poore block me right ke meters 5th, 6th aur 7th hain. Sirf 6th ka audit hota hai, jo right block ka 2nd hai.

**Kyun ye example?** Right block ke ranks left block ke size jitna khisakte hain.

### Brute force

Har type 3 event ke liye l se r tak chalo aur gino. 30000 walks me har ek ke 30000 steps tak, yaani lagbhag 900 million.

### Optimal

Har node rakhta hai ki kitne meters chalu hain aur `k` sums: local ranks 0, 1, ..., k-1 modulo k par readings. Do children judte hain to right ka rank `j`, `j + leftCount` modulo `k` ban jaata hai. To right sums rotate karke add karo. Badlaav par root tak ka raasta dobara banta hai. Walk apne blocks left se right padhti hai. Agar `before` meters gine ja chuke hain, to har block apna theek ek sum deta hai: local rank `k - 1 - before` modulo `k` wala.

## Code likho

Input padho, `inspectionTotals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lane-every-kth-live-meter-run]]

Time complexity O((n + q · log n) · k) hai aur extra space O(n · k) hai.

Aam galti: query ke blocks ko kisi bhi kram me jodna. Shift left wale hisse par tikta hai.

**Jab rank khisakta ho, to har node me har possible shift ka ek jawab rakho.**
