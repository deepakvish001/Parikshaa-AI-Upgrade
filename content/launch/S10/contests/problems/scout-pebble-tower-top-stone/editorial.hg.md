## Samasya

**Line ke bahut se hisson ke liye, padosiyon ka XOR baar baar lene ke baad bacha ek cell batao.**

```text
Input   Output
5 4     1001
10110
1 2
1 3
3 4
1 5
```

10 se 1, 101 se 0, 11 se 0 aur 10110 se 1 milta hai, to jawab 1001 hai.

## Samasya samjho

- `d = r - l` wala hissa neeche ki manzil ke upar `d` manzilein banata hai.
- Koi sawaal line ko badalta nahi.
- Jawab ek string me likhe jaate hain.

> **Note:** Pebble tab ginta hai jab usse top tak raaston ki ginti odd ho.

## Hal tak pahuncho

### Example 1: height 2 ka tower

Neeche 1 0 1 lo. Agli manzil 1 1 hai, top 0 hai. Teen pebbles se raaste 1, 2 aur 1 hain, to sirf dono sire wale ginte hain: 1 XOR 1 = 0.

**Kyun ye example?** Isse dikhta hai ki beech wala pebble do baar pahunchta hai aur khud kat jaata hai.

### Brute force

Har tower banane me lagbhag d² / 2 steps lagte hain, lambe hisson ke liye bahut slow.

### Optimal

Offset i se raaston ki ginti C(d, i) hai. Lucas se ye theek tab odd hai jab i ka har 1 bit d me ho. To top, d ke saare submasks i ka XOR hai. Poori line ko bits me rakho: B(d) ka bit s, s se shuru hone wale height d ke tower ka top hai. d me naya sabse uncha bit 2^k jodne par B = B XOR (B ko 2^k se shift karke) milta hai. Zaroori heights ko tree banao jisme d ka parent uska sabse uncha bit hataata hai, aur ek baar chalo. Har node n / 64 word operations leta hai.

## Code likho

Input padho, `topStones` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:scout-pebble-tower-top-stone-run]]

Time complexity O(2^17 · n / 64 + q) hai aur extra space O(17 · n / 64 + q) hai.

Aam galti: har hisse ke liye saare submasks par chalna, jo d = 65535 jaise par phat jaata hai.

**Binomial ki parity bits par ek subset test hai.**
