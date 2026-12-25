## Samasya

**Jodne aur hatane ke beech shelf ka k-th sabse chhota book number batao.**

```text
Input   Output
7       4
+ 4     7
+ 2     -1
+ 7
? 2
- 4
? 2
? 3
```

Teen add ke baad shelf 2, 4, 7 hai, to k = 2 par 4. 4 hatane par 2 aur 7 bachte hain: k = 2 par 7, aur k = 3 par -1.

## Samasya samjho

- Register me har number zyada se zyada ek baar hota hai.
- Sawaal badlavon ke beech aate hain, to aakhir me ek baar sort nahi kar sakte.
- Sawaal se shelf kabhi nahi badalti.

> **Note:** Kitaab do baar jodne ya gayab kitaab hatane se koi ginti nahi badalni chahiye.

## Hal tak pahuncho

### Example 1: ginti dekhkar neeche utarna

Kitaabein 10, 20, 30, 40 aur 50 lo, root par 30. Uske left subtree me 2 kitaabein hain. k = 4 ke liye left ki 2 aur root chhod do, to right me 1st kitaab dhoondho, jo 40 hai.

**Kyun ye example?** Har step ek comparison se poora subtree hata deta hai.

### Brute force

List rakho aur har sawaal par sort karo. 100000 lines par ye billions of steps hain.

### Optimal

1 se 100000 tak ke saare numbers ka balanced search tree socho, jisme kisi range ka node uska beech wala number hai. Har node me rakho ki uske subtree me kitni kitaabein hain. x jodne ya hatane ke liye root se x tak chalo aur har ginti ek badlo, par sirf tab jab shelf sach me badle. k-th ke liye k ko left ginti se milao: left jao, ruko, ya ghata kar right jao. Height 17 hai.

## Code likho

Input padho, `runRegister` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-library-kth-smallest-n-run]]

Time complexity O(q log V), V = 100000 hai aur extra space O(V) hai.

Aam galti: dobara add ya gayab removal par bhi ginti badalna, jisse aage ke saare jawab toot jaate hain.

**Har node me size rakhne se search tree ranking tree ban jaata hai.**
