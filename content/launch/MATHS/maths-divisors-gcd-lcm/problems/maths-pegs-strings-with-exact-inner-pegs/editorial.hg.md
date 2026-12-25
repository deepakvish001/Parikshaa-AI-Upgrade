## Samasya

**Wo doriyan gino jo theek k khoontiyon ke upar se jaati hain.**

```text
Input   Output
4 4 0   200
```

W = H = 4 aur k = 0 par 40 chhoti seedhi doriyan aur 160 tirchhi hain, yaani 200.

## Samasya samjho

- Khoontiyan rectangle ke poore number wale points hain.
- Dori ke do alag sire hain aur koi disha nahi.
- Jawab modulo 1000000007 liya jaata hai.

> **Note:** Step (dx, dy) gcd(dx, dy) - 1 khoontiyon ke upar se jaata hai.

## Hal tak pahuncho

### Example 1: 2 by 1 maidan

W = 2, H = 1 aur k = 1 par sirf lambai 2 wali do aadi doriyan chalti hain, har row me ek. 2 aur 1 wale tirchhe step ka gcd 1 hai. To jawab 2.

**Kyun ye example?** Lambi tirchhi dori bhi kisi khoonti ke upar se na jaaye, ye ho sakta hai.

### Brute force

Khoontiyon ka har pair try karo. Million by million maidan me 10^12 khoontiyan hain, namumkin.

### Optimal

Gcd theek g = k + 1 chahiye. Khadi aur aadi doriyan sidhe gino. Tirchhi ke liye dx = g·a aur dy = g·b lo jahan a, b coprime hain; har ek (W+1-dx)(H+1-dy) jagah, do jhukaav me baithti hai. a aur b ke common divisors d par Möbius sign sirf coprime pairs bachata hai. Fixed d par jod ek aage wali series guna ek upar wali series ban jaata hai, dono formula se. Sieve saare signs deta hai.

## Code likho

Input padho, `countStrings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-pegs-strings-with-exact-run]]

Time complexity O(min(W, H) log log) hai aur extra space O(min(W, H)) hai.

Aam galti: doosra jhukaav bhool jaana, to aadhi tirchhi doriyan chhoot jaati hain.

**"gcd barabar g" ko "g se bhaag do, phir sign wale jod se coprime pairs gino" banao.**
