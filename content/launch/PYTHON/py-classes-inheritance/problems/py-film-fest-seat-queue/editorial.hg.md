## Samasya

**Booking ko kaise design karo ki har cancel ke baad bhi waiting line fair rahe?**

```text
Input              Output
1 7                abstract ok
4 50               1 confirmed 150
book 1 regular 3   2 waiting
book 1 regular 2   3 waiting
book 1 crew 1      refund 120
cancel 1           promoted 2 100
info 3             promoted 3 0
show 1             CONFIRMED 0
money              free 1 waiting 0
                   130
```

Booking 1, 4 mein se 3 seats leti hai. Booking 2 fit nahi hoti, aur booking 3 uske peeche wait karti hai. Booking 1 cancel karne par 150 - 30 refund hota hai aur dono confirm ho jaati hain.

## Samasya samjho

- Sirf free seats se faisla nahi hota: pehle se wait karne wala pehle aata hai.
- Festival ke paas paisa wo hai jo diya gaya minus jo refund hua.

> **Note:** mana hui booking ko koi number nahi milta.

## Hal tak pahuncho

### Example 1: atka hua aage wala

Screening mein 4 seats hain, 2 seats wali do bookings confirm hain, phir ek 4 maangti hai aur ek 1. Booking of 2 cancel karo: aage wale ko 4 chahiye, to koi nahi hilta, chahe 1 seat fit ho jaati. 4 wali booking cancel karo: ab 1 wali booking aage hai aur confirm ho jaati hai.

**Kyun ye example?** ye line ke dono rules ek saath dikhata hai.

### Brute force

Sirf bookings ki list rakh kar free seats ginne aur aage wala dhoondhne ke liye scan karna sahi hai, par har command O(q) leti hai, yahan lagbhag 10^7 steps, aur ek hi filter har jagah dohraya jaata hai.

### Optimal

Abstract `Pass` har pass ko apna price rule aur limit deta hai, aur `Pass.of` shabd se object banata hai. Booking dataclass mein hai, uska stage `State` mein. Har screening apni free seats aur ek `deque` se bani hai. Ek private method booking confirm karta hai aur doosra aage wale ko tab tak serve karta hai jab tak wo fit ho. `book` aur `cancel` inhi par chalte hain, to rules ek jagah rehte hain. Line ke beech se hatane ka cost uski length hai, jo yahan theek hai.

## Code likho

Ek `Festival` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * q) in the worst case, O(q) deque work besides removals hai aur extra space O(n + q) hai.

Aam galti: line ko sirf seats khali hone par serve karna, aur bhool jaana ki aage wale ke hatne se baaki raasta khul sakta hai.

**Line ka rule ek baar likho aur har us badlaav ke baad call karo jo kisi ko aage badha sakta hai.**
