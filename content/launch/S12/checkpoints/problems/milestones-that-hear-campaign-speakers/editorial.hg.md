## Samasya

**Wo milestones gino jo kam se kam ek circle ke andar hain.**

```text
Input    Output
5 12     12
2 3 5
7 4 5
12 2 2
5 9 4
1 0 1
```

Speaker 1, 2, 3 aur 5 sadak tak pahunchte hain aur 0..10 aur 12 cover karte hain, yaani 12 milestones.

## Samasya samjho

- Sadak se bahut door wala speaker kuch cover nahi karta.
- Milestones sirf 0 se L tak ke poore points hain.
- Circle ke upar wale points bhi ginte hain.

> **Note:** Values 10^18 tak jaati hain, isliye 64-bit integers lo, aur JavaScript me BigInt.

## Hal tak pahuncho

### Example 1: do overlap karte speakers

L = 20 lo, ek speaker (5, 6) par range 10 wala aur ek (14, 0) par range 2 wala. Pehle ke paas jagah 100 − 36 = 64 hai, to h = 8 aur kaatne ke baad wo 0..13 cover karta hai. Doosra 12..16 cover karta hai. Union 0..16 hai, yaani 17 milestones, 19 nahi.

**Kyun ye example?** Isse sadak ke shuru par kaatna aur overlap ko ek baar ginna dono dikhte hain.

### Brute force

Har milestone ko har speaker se jaancho: 2·10^13 tak checks, bahut slow.

### Optimal

Sadak ka point x speaker i ko tab sunta hai jab `(x − x_i)^2 ≤ r_i^2 − y_i^2`. Right side negative ho to kuch nahi. Warna h integer square root hai, aur speaker `x_i − h` se `x_i + h` tak cover karta hai. 0..L me kaato. Tukdon ko left end se sort karo aur aakhri cover hua milestone yaad rakho. Har tukde se sirf uske aage wala hissa jodo.

## Code likho

Input padho, `heardPosts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:milestones-that-hear-campaign-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: floating point square root par bharosa karna. r = 10^9 aur y = 1 par wo 10^9 deta hai, jabki sahi value ek kam hai.

**Jab jawab poore points ginta ho, to ends sirf integers se nikaalo.**
