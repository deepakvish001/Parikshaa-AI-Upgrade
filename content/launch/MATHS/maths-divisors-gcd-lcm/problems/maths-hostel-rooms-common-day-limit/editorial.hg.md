## Samasya

**Padosi rooms ka sabse lamba run nikalo jiske periods ka LCM zyada se zyada L ho.**

```text
Input         Output
6 12          3
2 3 4 5 2 6
```

Periods 2, 3 aur 4 ka LCM 12 hai, jo fit hai. 5 jodne par 60 ho jaata hai, jo 12 se aage hai.

## Samasya samjho

- Block matlab padosi rooms.
- Uska milne wala din periods ka LCM hai.
- Koi akela room bhi fit na ho to jawab 0 hai.

> **Note:** LCM kuch hi rooms ke baad 64 bits se bahar ja sakta hai, isliye use bina check ke kabhi mat banao.

## Hal tak pahuncho

### Example 1: purane block ke andar se shuru hone wala block

Periods 5, 4, 3 aur limit 12 lo. Room 1 ka LCM 5 hai. 4 jodne par 20 hota hai, jo bahut bada hai, to sirf 4 wala block bachta hai. 3 jodne par 12 hota hai, jo fit hai. Sabse lamba block 4, 3 hai, length 2.

**Kyun ye example?** Isse dikhta hai ki block tootne ke baad bhi uska chhota aakhri hissa chalta reh sakta hai.

### Brute force

Har start aazmao aur block ko badhao jab tak fit ho. 50000 rooms par lambe blocks ke saath ye ek billion se zyada GCD steps hain.

### Optimal

Aakhri room r fix karo. r par khatam blocks left ki taraf badhte hain, aur har LCM agle ko divide karta hai. To har naya alag value pichhle se kam se kam do guna hai, aur 10^15 tak aise lagbhag 50 hi hain. In values ko har ek ke sabse pehle start ke saath rakho. Agle room ki list me akela naya room aur har purana value uske saath juda hua hota hai; L se aage wale hata do. Guna se pehle `factor = x / gcd(v, x)` lo aur `v > L / factor` check karo. Sabse purani entry yahan khatam hone wala sabse lamba block deti hai.

## Code likho

Input padho, `longestBlock` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-hostel-rooms-common-day-run]]

Time complexity O(n · log L · log V) hai aur extra space O(log L) hai.

Aam galti: pehle guna karna aur baad me compare karna. Product overflow hokar chhota dikh sakta hai.

**Ek index par khatam hone wale alag LCM kam hote hain; bas wahi rakho.**
