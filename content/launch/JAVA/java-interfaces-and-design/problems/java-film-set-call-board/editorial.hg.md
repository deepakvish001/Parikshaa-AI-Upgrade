## Samasya

**Jab batane ke dauraan hi members aayein aur jaayein, to line ke har member ko kaise batayein?**

```text
Input       Output
5           1
in loyal    2
in temp 1   2 33
call        1 1
call        no
out 2
```

Call 1 loyal aur temp dono sunte hain. Temp ki ek call ho gayi, to wo chala jaata hai.

## Samasya samjho

- Call us line ko jaati hai jo call shuru hote waqt thi.
- Number dobara use nahi hote, aur naya member end mein khada hota hai.

> **Note:** sona ek member ki state hai, board ki nahi.

## Hal tak pahuncho

### Example 1: aage khada relay

`relay 1` aur phir `loyal` jodo: numbers 1 aur 2. Call: dono sunte hain, member 1 jaata hai aur member 3 2 ke peeche aata hai. Agli call 2 phir 3 tak jaati hai, aur member 4 2 ke peeche aata hai.

**Kyun ye example?** har call mein line badalti hai, phir bhi na koi chhootta hai na do baar sunta hai.

### Brute force

List rakho aur har `out` par number khojo. 55000 members aur 55000 aisi requests ho to arabon comparisons.

### Optimal

Har member ka object apni state rakhe: kitni calls baaki aur so raha hai ya jaaga. Board unhe `LinkedHashMap` mein rakhta hai, jo joining order rakhta hai aur number se constant time mein hataata hai. `call` pehle values ko `ArrayList` mein copy karta hai aur copy par chalta hai, to hatana aur jodna sirf asli line ko chhoota hai. Aisi copy zyada se zyada 20 baar banti hai.

## Code likho

Ek `Board` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) plus 20 walks over the line hai aur extra space O(q) hai.

Aam galti: jis list par chal rahe ho usi se hatana; Java `ConcurrentModificationException` deta hai, ya index wala loop chupchaap agle member ko chhod deta hai.

**Jis list se notify kar rahe ho use mat badlo; snapshot se notify karo.**
