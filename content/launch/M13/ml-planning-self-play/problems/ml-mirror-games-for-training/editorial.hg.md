## Samasya

**Har record ki 8 training rows banao aur us net ka sabse kam mean loss nikaalo jise ek jaise boards par ek hi jawab dena hai.**

```text
Input           Output
1               4 0.250000 1.039721
2 2
1 1 1 0 0 0
0 2 2 0 0
-1 0 -1 0 0 0
0 0 0 4 0
```

Dono records kone mein ek apna stone dikhate hain. Ek game jeeta gaya, ek draw raha, isliye sabse achhi value 0.5 hai aur har row par 0.25 bachta hai.

## Samasya samjho

- Board, value aur policy teeno chalne wale ki taraf se hone chahiye.
- Chaal apne cell ke saath ghoomti hai; pass ka koi cell nahi, wo jaisa hai waisa hi rehta hai.
- Har row ek baar ginti hai, uski search mein 4 visits hon ya 1000.

> **Note:** Agar asli training is floor ke thoda hi upar khadi hai, to aur steps kaam nahi aayenge. Sirf doosra data ya behtar search kaam aayegi.

## Hal tak pahuncho

### Example 1: beech mein ek stone

Board 3 by 3, beech mein apna stone, aur search ne sirf upar wali beech ki cell aazmayi. Saari 8 rows wahi board dikhati hain, par pasandida cell upar, baayein, neeche ya daayein hai, har ek do baar. Sabse achha jawab har ek ko 1/4 hai, aur log 4 = 1.386294 bachta hai, sirf ek record se.

**Kyun ye example?** Ye dikhata hai ki ek board khud se bhi asahmat ho sakta hai.

### Brute force

32,000 rows mein se har ek ke liye saari rows mein wahi board dhoondho: ek billion comparisons.

### Optimal

Ek board ke liye $(z - v)^2$ ka sum $z$ ke mean par sabse chhota hai. Policy wala hissa tab sabse chhota hai jab $p$ sab $\pi$ ka mean ho, aur tab wo usi mean ki entropy hai. Isliye index table ko 8 tarah ghumao, use stones aur chaalon dono par lagao, barabar boards ke group banao aur har group ko uski rows se weight do.

## Code likho

Input padho, `lowest_loss` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(M n^2 log M) hai aur extra space O(M n^2) hai.

Aam galti: Chaalon ko board se ulta ghumana. Index table par `np.rot90` lagane se dono ek hi kram mein chalte hain.

**Loss ka floor wahan hai jahan data khud se asahmat hai.**
