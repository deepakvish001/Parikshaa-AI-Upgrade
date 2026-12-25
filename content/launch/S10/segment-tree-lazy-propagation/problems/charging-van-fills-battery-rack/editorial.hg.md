## Samasya

**Ek battery se right ki taraf units daalo aur ranges nikaalo; aakhri battery, bachi units ya nikaala charge batao.**

```text
Input     Output
4 5       3 0
5 3 4 6   4 0
1 2 5     7
1 1 8     4 8
2 2 3     0 2
1 1 20
1 3 2
```

Sample 1 ki vans pehle batteries 2 aur 3 bharti hain, phir 1, 3 aur 4. 2 se 3 nikaalne par 7. Teesri van ke 8 units bachte hain, aur chauthi ko jagah nahi milti.

## Samasya samjho

- Bhari battery bina kuch liye paar ho jaati hai.
- Aakhri battery wahi hai jisme sach me charge gaya.
- Nikaalne se batteries khaali ho jaati hain.

> **Note:** k 10^10 tak ho sakta hai, to 64 bit lo.

## Hal tak pahuncho

### Example 1: teen batteries

Capacities 4, 2, 5. 1 par 5 units wali van battery 1 bharti hai aur battery 2 me 1 daalti hai. 1 se 10 units wali doosri van 1 aur 5 daalti hai, 4 bachte hain aur aakhri battery 3.

**Kyun ye example?** Isse bhari battery ko chhodna aur rack ke end par bachat dikhti hai.

### Brute force

Battery by battery chalo, rack lagbhag bhara ho to karib 1 billion steps.

### Optimal

Har node capacity, khaali jagah, jagah wali sabse right battery aur full ya khaali mark rakhta hai. p se daalte waqt jo node ki jagah bachi units me samaaye use poora le lo, warna bachchon par jao. Sirf p tak ka aur rukne ki jagah tak ka raasta khulta hai. Nikaalna normal range assign hai jo capacity minus jagah lautata hai.

## Code likho

Input padho, `chargeRack` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:charging-van-fills-battery-rac-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: poore nodes bharna par khaali karne ke baad sabse right khaali battery update na karna.

**Jab koi process khaali jagah ka prefix khaata hai, poore nodes nipta do aur sirf rukne wali jagah tak utro.**
