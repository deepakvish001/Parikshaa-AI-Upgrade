## Samasya

**Har rate ke liye batao ki katore par kadam kaise chalte hain aur k kadam ke baad kahan hain.**

```text
Input                       Output
1                           crawls 4.823576
6 3 1 2 5                   glides 2.375000
0.01 0.25 0.5 0.75 1 1.25   lands 2.000000
                            bounces 1.625000
                            swings -1.000000
                            escapes -8.125000
```

a = 1 par ek kadam distance ko 1 − 2 · rate se guna karta hai. Chhe rates ke liye ye 0.98, 0.5, 0, −0.5, −1 aur −1.5 hai, har naam ke liye ek.

## Samasya samjho

- Distance apna sign rakhta hai, isliye negative factor ka matlab doosri side hai.
- Naam rate ka hai, chahe `k` 0 ho ya start tala ho.
- `far` `k` kadam ke baad ki jagah ke baare mein hai: escape karne wala rate abhi paas bhi ho sakta hai.

> **Note:** Zyada khade katore ko chhota rate chahiye. Bhaagne ki seema rate = 1/a hai, isliye khadapan double ho to sabse bada safe rate aadha ho jaata hai.

## Hal tak pahuncho

### Example 1: ek kam khada katora

a = 0.5, c = 10, start 14, rate 1.8 lo. Factor 1 − 1.8 = −0.8 hai. Distances 4, −3.2, 2.56 hain, isliye do kadam ke baad x 12.56 hai, aur naam `bounces` hai.

**Kyun ye example?** Ye har baar tale ke paar jaata hai aur phir bhi paas aata hai, yaani sirf paar jaana haar nahi hai.

### Brute force

Har rate ke liye saare k kadam chalo. 20,000 rates aur das lakh kadam par ye 20 billion kadam hain.

### Optimal

Slope 2a(x − c) hai. Ise kadam mein daalo aur dono taraf se c ghatao: naya distance purane ka (1 − 2 · rate · a) guna hai. Is factor ko q kaho. 0.9, 0 aur −1 ke mukable uski jagah naam deti hai, chhoti chhoot ke saath. Jagah c + (start − c) · q^k hai. Start c ke barabar ho to seedha c jawab do.

## Code likho

Input padho, `try_rates` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m) hai aur extra space O(m) hai.

Aam galti: Sirf power par bharosa karna. Escape karne wale rate ke liye q^k infinity ban jaata hai, aur infinity guna 0 distance koi number nahi hai.

**Katore par ek rate ki poori kahani ek hi factor bata deta hai.**
