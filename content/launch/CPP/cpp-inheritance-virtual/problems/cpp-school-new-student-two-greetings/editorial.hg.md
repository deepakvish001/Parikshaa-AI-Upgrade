## Samasya

**Aisa `Student` kaise likhein jo `Person` bhi ho aur wo hissa pehle banaye?**

```text
Input     Output
2         Person meena
meena 6   Student of class 6
ravi 10   Welcome meena
          Person ravi
          Student of class 10
          Welcome ravi
```

Meena ke liye program pehle base constructor se `Person` wali line print karta hai, phir `Student` se class wali line, phir welcome. Ravi ke liye bhi aisa hi hota hai.

## Samasya samjho

- `Student` object ke andar poora ek `Person` hota hai.
- Child public hai, isliye jahan `const Person&` chahiye wahan `Student` de sakte ho.

> **Note:** base ka constructor hamesha derived constructor ki body se pehle chalta hai.

## Hal tak pahuncho

### Example 1: ek naya bachcha

Class 8 ka bachcha kiran lo. Line `Student s(name, grade)` `Student` ka constructor bulati hai. Uski body chalne se pehle `Person(name)` chalta hai: wo kiran save karke `Person kiran` print karta hai. Ab body `Student of class 8` print karti hai. Aakhir mein `welcome(s)` naam `Person` wale hisse se padhta hai.

**Kyun ye example?** dono log lines ka order language tay karti hai, tumhare class likhne ke tareeke se nahi badalta.

### Brute force

Classes chhod kar teeno lines `main` mein print kar sakte ho. Par diya hua `welcome` function `const Person&` leta hai, to aisa type chahiye jo sach mein `Person` ho, aur uska code haath se copy karna bekaar mehnat hai.

### Optimal

`class Student : public Person` likho. Uska constructor body se pehle `: Person(name)` likh kar naam base ko deta hai. Body sirf class wali line print karti hai. `Person` ka bina argument wala constructor nahi hai, isliye ye call chhodne par code compile hi nahi hota. Naam `Person` ke andar private rehta hai, aur `name()` use padhta hai.

## Code likho

Ek `Student` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `Student` ke andar `Person` wali line dobara print karna; base constructor use pehle hi print kar chuka hai, to wo do baar aati hai.

**Child object andar se, parent wale hisse se, bahar ki taraf banta hai.**
