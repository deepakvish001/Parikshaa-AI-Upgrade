## Samasya

**Aisi line chalao jisme classmates saath khade hote hain, aage se saamaan milta hai, aur koi bhi nikal sakta hai.**

```text
Input   Output
7       1
J 1 7   3
J 2 8   4
J 3 7
S
J 4 7
S
S
```

Students 1 aur 3 class 7 ke hain, to 3, 1 ke peeche aur 2 se aage khada hota hai. 1 ko saamaan milne ke baad class 7 ka student 4, 3 ke peeche lagta hai. Do baar S se 3 aur 4 milte hain.

## Samasya samjho

- Line me ek class ke students hamesha ek block me hote hain.
- Jis class ka koi line me nahi, uska block nahi, to agla student end me jaata hai.
- Sirf `S` kuch print karta hai.

> **Note:** Kisi class ka block line me kahin bhi ho sakta hai, aur us class ke students aate rahen to wo apni jagah rakhta hai.

## Hal tak pahuncho

### Example 1: block jiska aakhri student chala jaata hai

Class 2 ke students 6 aur 7 aate hain, phir class 3 ka student 8. Line 6, 7, 8 hai. 7 nikalta hai, to class 2 ka aakhri ab 6 hai. Class 2 ka naya student 9, 6 ke peeche lagta hai, aur line 6, 9, 8 hai.

**Kyun ye example?** Ye wahi case test karta hai jisme yaad rakha aakhri student peeche se aage khisakta hai.

### Brute force

List rakho, class aur student ke liye usme search karo, aur daalo ya hatao. Har operation poori line padh sakta hai, jo worst case me billions steps hai.

### Optimal

Doubly linked list rakho: har student ka aage aur peeche wala, uski class, aur har class ka aakhri student. Join class ke aakhri ke baad daalta hai, ya end me. Leave student ko list se nikalta hai. Wo class ka aakhri tha, to aage wala tabhi uski jagah leta hai jab usi class ka ho. Serve matlab head se leave.

## Code likho

Ek `TuckLine` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tuck-shop-line-classmates-toge-run]]

Time complexity O(1) a operation hai aur extra space O(students) hai.

Aam galti: aakhri ke jaate hi class ka tail hamesha saaf kar dena.

**Har block ke end ka ek pointer rakho, baaki kaam list karti hai.**
