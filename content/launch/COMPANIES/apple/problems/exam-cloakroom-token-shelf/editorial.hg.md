## Samasya

**C shelves aur time limit wala cloakroom chalao aur har command ke liye ek line print karo.**

```text
Input             Output
2 6               OK
PUT 1 11 500 10   OK
PUT 2 22 600 10   500
GET 5 11          OUT 22
PUT 6 33 700 10   NONE
GET 7 22          1
COUNT 15
```

Tokens 11 aur 22 dono shelves bhar dete hain. Time 5 ka GET token 11 ka end 11 se 15 kar deta hai. To 12 par khatam hone wala token 22 sabse pehle khatam hota hai aur 33 aane par nikalta hai.

## Samasya samjho

- Bag apne end time par hi chala jaata hai, uske baad nahi.
- Rakhe hue bag ka end sirf GET aur badalne wala PUT badalta hai.
- Nikalne wala bag pehle end time se aur phir aakhri use se chuna jaata hai.

> **Note:** Ye aam least-recently-used store nahi hai: purana use hua bag bhi rehta hai agar uska end time door ho.

## Hal tak pahuncho

### Example 1: barabari aur restart

2 shelves ke saath time 0 par token 4 aur phir token 9 rakho, dono 6 seconds ke liye. Time 0 par token 4 ka GET uska end 6 hi rakhta hai par use naya bana deta hai. Token 2 ke PUT ko 6 par khatam hone wale do bags me se ek nikaalna hai, to token 9 jaata hai.

**Kyun ye example?** End times barabar hain, to sirf aakhri use faisla karta hai.

### Brute force

Dictionary rakho aur har command par har bag dekho. 20000 shelves aur 60000 tak commands par ye karodon steps hain. Sirf COUNT aur bhare room wale PUT par scan karna bhi dheema hai, jab lagbhag har PUT ko room bhara milta hai.

### Optimal

Map har token ka end time, aakhri use, bag aur `d` deta hai. Min-heap me `(end, use, token)` rehta hai. Rakhne ya restart par nayi entry daalte hain aur purani padi rehti hai. Entry tabhi sahi hai jab map me wo token usi use number ke saath ho. Har command se pehle wo sahi entries nikaalo jinka end `t` se zyada nahi. Shelf chahiye to pehli sahi entry wala bag nikalta hai. Har entry ek baar push aur ek baar pop hoti hai.

## Code likho

Ek `Cloakroom` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:exam-cloakroom-token-shelf-run]]

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: purani entries ko skip karna bhoolna, jisse abhi renew hua bag bahar ho jaata hai.

**Jab order baar baar badle, to nayi entry daalo aur purani ko baad me jaancho.**
