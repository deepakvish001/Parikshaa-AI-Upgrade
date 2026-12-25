## Samasya

**Saath wali seats ki bookings aur stretches ke releases sambhalo.**

```text
Input   Output
10 6    1 4 0 2 8
B 3
B 4
B 4
L 2 4
B 4
B 3
```

Seats 1 se 7 bhar jaati hain, chaar fit nahi hote, phir seats 2 se 5 khulti hain aur seat 2 se book hoti hain.

## Samasya samjho

- Booking sabse chhoti pehli seat wala block leti hai.
- Release me pehle se khaali seats bhi ho sakti hain.
- Fail hui booking kuch nahi badalti aur 0 deti hai.

> **Note:** Design round me code likhne se pehle batao ki har node kya rakhta hai.

## Hal tak pahuncho

### Example 1: do halves ke paar run

Halves `x x . .` aur `. . . x`, jahan dot khaali hai. Left half ka best run 2 aur right half ka 3 hai, par beech me milkar 2 + 3 = 5 khaali seats hain.

**Kyun ye example?** Isse dikhta hai ki node ko apne ends chhoone wale runs kyun chahiye.

### Brute force

Har seat ka flag rakho aur har booking par scan karo. 100000 seats aur 20000 requests par ye 2 billion steps tak hai.

### Optimal

Segment tree ka har node left end ka khaali run, right end ka run aur andar ka best rakhta hai. Parent children se banta hai, aur crossing run left child ka right plus right child ka left hai. Lazy mark poore segment ko khaali ya booked paint karta hai. Book karne ke liye neeche utro: left child me k ka run ho to wahan, warna crossing run kaafi ho to wahi, warna right child. Phir wo range paint karo.

## Code likho

Input padho, `seatDesk` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cinema-row-first-free-block-run]]

Time complexity O(q log n) hai aur extra space O(n) hai.

Aam galti: beech paar wale run se pehle right child dekhna, jo baad wala block book kar deta hai.

**Badalti row me first fit ke liye tree me prefix, suffix aur best runs rakho.**
