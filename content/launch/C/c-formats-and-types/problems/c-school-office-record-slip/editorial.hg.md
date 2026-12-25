## Samasya

**Slip ki har value ke saath kaunsa format letter jaata hai?**

```text
Input                    Output
1                        17 R kabir 500 255
17 R kabir 500 255 1.5   ff 377 1.500000 1.500000e+00
```

Roll `long` hai aur `%ld` leta hai. House ek `char` hai, `%c`, aur naam string hai, `%s`. Locker 255 teen alag letters se `255`, `ff` aur `377` print hota hai.

## Samasya samjho

- Wahi locker value teen baar print hoti hai, base 10, 16 aur 8 mein.
- Wahi doori do baar print hoti hai, do forms mein.

> **Note:** letter sirf ye chunta hai ki value kaise dikhe; value nahi badalta.

## Hal tak pahuncho

### Example 1: ek value teen bases mein

Locker 64 aur doori 0.25 lo. `%u` `64` print karta hai. `%x` `40` print karta hai, kyunki 4 guna 16, 64 hota hai. `%o` `100` print karta hai, kyunki 64, 8 guna 8 hai. `%f` `0.250000` aur `%e` `2.500000e-01` print karta hai, jiska matlab hai 2.5 ko 10 se divide karna.

**Kyun ye example?** saare number letters ek saath dekh kar compare ho jaate hain.

### Brute force

Tum har number ke digits baar baar divide karke nikaal sakte ho. Code bahut ho jaata hai, aur `printf` ko ye pehle se aata hai.

### Optimal

`printf` tumhari di hui values ki types nahi dekh sakta. Wo format ke letters par bharosa karta hai. Isliye unhe milao: `long` ke liye `%ld`, `long long` ke liye `%lld`, `unsigned int` ke liye `%u`, usi unsigned value ko base 16 aur 8 mein `%x` aur `%o`, `char` ke liye `%c`, string ke liye `%s`, aur `double` ke liye `%f` aur `%e`. Galat letter chhoti galti nahi hai: behaviour undefined ho jaata hai.

## Code likho

Input padho, `print_slip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: har jagah `%d` lagana. Bada fund apna upar ka hissa kho deta hai aur bada locker code negative ho jaata hai.

**Pehle type padho, phir letter chuno.**
