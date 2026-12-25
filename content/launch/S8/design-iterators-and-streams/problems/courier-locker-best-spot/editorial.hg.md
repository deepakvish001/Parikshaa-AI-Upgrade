## Samasya

**Har customer ke baad sabse kam kul doori wali jagah aur wo total do.**

```text
Input          Output
5              8 0
8 2 14 3 100   2 6
               8 12
               3 17
               8 109
```

Do customers ho to unke beech har jagah barabar achhi hai, to shuruaat ke paas wali jeetti hai. Zyada hon to jagah beech wali position hai.

## Samasya samjho

- Total me har customer ek baar gina jaata hai.
- Barabar achhi jagahon me sabse chhoti position lo.
- Total `2^31` se bahut upar ja sakta hai.

> **Note:** Ek metre daayein jaane se total (baayein ya yahin wale customers) minus (daayein wale) se badalta hai.

## Hal tak pahuncho

### Example 1: teen customers

Customers 1, 4 aur 10 par. 4 par total 3 + 0 + 6 = 9. 5 par 4 + 1 + 5 = 10, aur 3 par 2 + 1 + 7 = 10. To 4 sabse achhi.

**Kyun ye example?** Isse dikhta hai ki ek taraf bahut door ho tab bhi beech wala jeetta hai.

### Brute force

Har customer ke baad sort karke saari dooriyan jodo. 30000 customers par ye karodon steps hain.

### Optimal

Sabse achhi jagah lower median hai. Neeche aadha max-heap me aur upar aadha min-heap me rakho, neeche wala barabar ya ek bada, aur dono ka sum rakho. Neeche wale ka top median m hai. Neeche wale `m·size − sum` chalte hain aur upar wale `sum − m·size`.

## Code likho

Ek `LockerPlanner` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:courier-locker-best-spot-run]]

Time complexity O(log q) per customer hai aur extra space O(q) hai.

Aam galti: beech wali ki jagah average position lena.

**Dooriyon ka sum median par sabse kam hota hai, aur do sums use turant de dete hain.**
