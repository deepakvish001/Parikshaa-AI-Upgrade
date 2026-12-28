## Samasya

**Word chunne wale program ko theek karo jo sirf sabse likely words le sakta hai, taaki wo hamesha sahi chance ke saath ek word de.**

```text
Input                         Output
2                             2 0.333333
4 0.6000 0.7000               1 1.000000
0.0000 0.0000 0.0000 0.0000
2 0.5000 0.9000
0.0000 900.0000
```

Sums 0.25, 0.5, 0.75 teesre word par 0.6 tak pahunchte hain, isliye teen words liye jaate hain aur har ek ko 1/3 milta hai. Toota program do words rakhta hai, unka sum 0.5 hai, aur 0.7 ko kuch nahi milta.

## Samasya samjho

- `p` wo sum hai jahan tak pahunchna hai, deewar nahi jiske neeche rehna hai.
- `u` sirf liye gaye words par faila hai, isliye unke chances ka sum 1 hona chahiye.
- Return hone wala chance naya wala hai.

> **Note:** Sure machine sabse zyada fail hoti hai, kyunki uska pehla word akela hi `p` ke paar jaata hai aur baaki sabke saath phenk diya jaata hai.

## Hal tak pahuncho

### Example 1: teen words

Chances 0.6, 0.3, 0.1, `p` 0.8 aur `u` 0.7. Sums 0.6 aur 0.9: do words liye jaate hain. Naye chances 0.667 aur 0.333. Running sum 0.667 hai, 0.7 se upar nahi, phir 1. Doosra word chuna jaata hai, chance 0.333.

**Kyun ye example?** Toota program sirf 0.6 wala pehla word rakhta hai, aur 0.7 usse bada hai, isliye -1 return hota hai.

### Brute force

Har baar bache hue words mein sabse likely dhoondho. 50,000 words mein lagbhag sab liye jaayein to ye ek billion se zyada steps hain.

### Optimal

Ek baar sort karo aur running sums lo. Jo pehla sum `p` tak pahunchta hai, wahi rakhne wala aakhri word batata hai. Rakhe hue chances ko unke sum se bhaag do, running sum phir banao aur `u` se upar wala pehla word return karo.

## Code likho

Input padho, `pick_word` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Bimari ki jagah nishaan ka ilaaj: kuch na mile to pehla ya aakhri word return kar dena. Chuppi chali jaati hai, par chances abhi bhi galat hain.

**Line paar karne wale word ko rakho, phir chances ka sum 1 karo.**
