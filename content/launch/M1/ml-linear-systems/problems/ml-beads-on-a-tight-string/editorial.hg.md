## Samasya

**Batao ki tane hue dhaage ka har moti kitna neeche jaata hai, 50000 motiyon tak.**

```text
Input   Output
1       2.000000 3.000000
2
1 2 1
1 1
2 8
```

2 aur 3 neeche jaane par dono motiyon ke khinchaav jud kar theek weights 2 aur 8 bante hain.

## Samasya samjho

- Har equation mein ek moti aur uske do padosi hi aate hain.
- Pins aise moti hain jo kabhi nahi hilte.
- Cushion ki wajah se har moti ka apna number uske padosiyon ke jod se bada hai, isliye rows ki jagah badalni nahi padti.

> **Note:** Points se guzarti smooth curves, rod mein garmi aur kai time series models mein yahi teen diagonals aate hain.

## Hal tak pahuncho

### Example 1: do moti haath se

Pull 1, 1, 1, cushion 1, 1, weights 3 aur 8. Moti 0: 3 h0 - h1 = 3, isliye h0 = 1 + h1 / 3. Ise moti 1 mein daalo: 3 h1 - h0 = 8 ban jaata hai (8 / 3) h1 = 9, isliye h1 = 3.375. Wapas chalo: h0 = 1 + 1.125 = 2.125.

**Kyun ye example?** Moti 1 ko moti 0 ki sirf ek baat chahiye thi. Zyada moti hote tab bhi usse purani koi baat nahi chahiye hoti.

### Brute force

Poori table likho aur saaf karo. 50000 motiyon ke liye ye 2.5 billion jagah hain, lagbhag sab zero.

### Optimal

Right ki taraf chalo. Jab kisi moti ki baari aati hai, uske pehle wala pehle se ek number plus is moti ka guna hota hai. Use daalo aur divide karo, to ye moti ek number plus agle ka guna ban jaata hai. Aakhri moti ke baad pin hai, isliye uski value pata hai. Wapas chalo aur baaki bharo.

## Code likho

Input padho, `bead_sinks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Integer arrays ke andar hi diagonals badalna. NumPy har fraction ko chupchaap kaat deta hai, aur jawab lagbhag sahi dikhta hai.

**Jahan har unknown sirf padosiyon se baat karta hai, wahan ek walk jaane ki aur ek wapasi ki kaafi hai.**
