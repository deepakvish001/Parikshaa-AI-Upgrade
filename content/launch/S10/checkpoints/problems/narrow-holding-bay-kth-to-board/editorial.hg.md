## Samasya

**Gino ki passenger x dead-end bay se k-ve number par kitne tareekon se bahar aata hai.**

```text
Input   Output
3 2 2   2
```

Teen passengers ke paanch orders hain. Passenger 2 doosre number par tab hai jab 3 pehle nikle aur 2 se pehle koi na nikla ho, ya 1 pehle nikal chuka ho.

## Samasya samjho

- Bay last in, first out chalti hai.
- Moves ka har sequence apna alag order deta hai.
- Passenger x tay hai, aur uski jagah k bhi.

> **Note:** Andar jaane ko `+` aur bahar aane ko `-` likho. String me `-` kabhi `+` se zyada nahi hote.

## Hal tak pahuncho

### Example 1: chhota case jisme saare hisse hain

4 passengers, x = 2 aur k = 3 lo. Agar 2 ke andar jaane se pehle koi nahi nikla, to uske wait me do log andar-bahar honge: 2 tareeke, aur 1 uske baad board karega. Agar 1 pehle nikal chuka, to 3 andar-bahar hota hai aur 4 baad me aata hai: 1 tareeka.

**Kyun ye example?** Isse dikhta hai ki d fix hote hi teeno hisse alag ho jaate hain.

### Brute force

Har step par dono moves try karo aur har order jama karo. Orders `4^n` ki tarah badhte hain, to ye sirf bahut chhote `n` par chalta hai.

### Optimal

Maan lo `x` ke andar jaate waqt `d` log bahar hain. Pehle hisse me `x - 1` andar aur `d` bahar hain aur ginti kabhi zero se neeche nahi jaati: ballot number. `x` ke wait me `m = k - 1 - d` log uske upar andar-bahar hote hain: Catalan number. Baad me bay me `h = x - 1 - d` log hain aur `u = n - x - m` bahar: phir ballot number. Factorials aur inverses se multiply karke saare `d` par jodo.

## Code likho

Input padho, `boardingOrders` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:narrow-holding-bay-kth-to-boar-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: aakhri hisse ko naya Catalan number maan lena aur wait kar rahe `h` logon ko bhool jaana.

**Stack wali kahani ko us moment par kaato jab ek element andar jaata hai aur jab bahar aata hai.**
