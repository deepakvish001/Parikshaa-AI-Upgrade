## Samasya

**Cables aate aur jaate hain, aur har message apna size us pal sender ke component ke har node me jodta hai.**

```text
Input   Output
3 6     14 12 7
1 1 2
3 1 5
1 2 3
3 3 7
2 2 1
3 1 2
```

Pehla message domes 1 aur 2 tak, doosra teenon tak, teesra sirf dome 1 tak jaata hai, to 14, 12 aur 7.

## Samasya samjho

- Component message ke pal par nirbhar hai.
- Saare events pata hain, to hum unhe kisi bhi aise tareeke se chala sakte hain jo wahi nateeja de.
- Totals 32 bits se bahut bade hain.

> **Note:** DSU edge hata nahi sakta, par sabse haal ka union ulta kar sakta hai.

## Hal tak pahuncho

### Example 1: Total neeche dena

Root A ke paas pehle se 30 hai jab dome B uske neeche judti hai, to B 30 note karti hai. 4 aur 5 ke do message group me jaate hain, aur A ke paas ab 39 hai. Union ulatne par B ko 39 - 30 = 9 milta hai, theek unke saath wale waqt ke messages.

**Kyun ye example?** Ye dikhata hai ki union ke waqt liya gaya note kyun chahiye.

### Brute force

Har message par group search karna har message par n tak, kul lagbhag 10^9.

### Optimal

Cable bichhne se hatne tak, ya ant tak, jeeta hai. Har life span ko event numbers ke tree ke O(log q) nodes me daalo. Depth-first walk node ke cables jodti hai, children dekhti hai aur jod ulat deti hai. Message wala leaf uska size sender ke root me jodta hai. Path compression ke bina union by size find tez rakhta hai aur undo aasaan. Undo child ko jodne ke baad se root ke total ka antar deta hai.

## Code likho

Input padho, `receivedTotals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:dome-cables-night-picture-tota-run]]

Time complexity O(q log q log n) hai aur extra space O(n + q log q) hai.

Aam galti: Path compression lagana, ya kabhi na hatne wale cables bhool jaana.

**Jab delete mushkil ho par bhavishya pata ho, to deletions ko time spans aur undo me badlo.**
