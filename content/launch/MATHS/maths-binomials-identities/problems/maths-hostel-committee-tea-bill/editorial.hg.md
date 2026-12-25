## Samasya

**Range ke dino par `i · C(i, k)` jodna hai, aur sawaal bahut hain.**

```text
Input   Output
4       35
2 4 2   6
1 3 0   29
3 5 4   5
5 5 5
```

Day 2 se 4 tak k = 2 par binomials 1, 3, 6 hain, weight 2, 3, 4, to total 35.

## Samasya samjho

- Ek din ka kharcha lists ki ginti guna maujood students.
- Jis din `k` se kam students hain, kharcha zero hai.
- Sawaal bahut hain, to har jawab din par loop ke bina chahiye.

> **Note:** Hockey stick identity: `C(m, m) + C(m+1, m) + ... + C(N, m) = C(N+1, m+1)`. Ye Pascal's rule baar baar lagane se milti hai.

## Hal tak pahuncho

### Example 1: ek chhota column

m = 2 par values C(2,2)=1, C(3,2)=3, C(4,2)=6, C(5,2)=10 hain. Sum 20 hai, aur `C(6, 3)` bhi 20.

**Kyun ye example?** Ek term aur jodna bas Pascal's rule ka ek kadam hai, isliye sum ek hi binomial rehta hai.

### Brute force

Har sawaal me dino par loop. 30000 ranges aur 200000 din par 6 billion steps.

### Optimal

`(i − k)·C(i, k) = (k+1)·C(i, k+1)` hai, to `i·C(i,k) = (k+1)·C(i,k+1) + k·C(i,k)`. Ab dono hisse column hain, 0 se N tak unke sum `C(N+1, k+2)` aur `C(N+1, k+1)` se aate hain. Jawab R tak ki value minus L − 1 tak ki value. Factorials ek baar bana lo.

## Code likho

Input padho, `teaBills` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-hostel-committee-tea-bil-run]]

Time complexity O(N + q), N is the largest day hai aur extra space O(N) hai.

Aam galti: L − 1 ki jagah L tak ka total ghatana, jisse pehla din gayab ho jaata hai.

**Pascal triangle ka column jodo to jawab ek kadam neeche-daayen wali entry hai.**
