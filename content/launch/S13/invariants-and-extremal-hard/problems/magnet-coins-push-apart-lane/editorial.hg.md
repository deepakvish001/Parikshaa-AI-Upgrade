## Samasya

**Pushes gino jab tak har khaane me zyada se zyada ek sikka na ho.**

```text
Input   Output
2       14
4 4
0 4
```

0 wali dheri ko doosre sikke ke liye 1 push, teesre ke liye 0 aur chauthe ke liye 4 chahiye: 5 pushes. 4 wali dheri ko doosre sikke ke liye 1, teesre ke liye 0, aur chauthe ke liye 4 · 2 = 8 pushes chahiye, kyunki tab sabse paas ke khaali khaane 0 aur 6 hain. Total 14 hai.

## Samasya samjho

- Khaane dono disha me hamesha chalte rehte hain, negative numbers tak bhi.
- Dheriyan kisi bhi kram me aati hain.
- Jawab 32 bits se bada ho sakta hai: 200000 sikkon ki ek dheri ko 10^14 se zyada pushes chahiye.

> **Note:** Pushes ka kram azaad hai, to hum wo kram chun sakte hain jisme ginna sabse aasaan ho.

## Hal tak pahuncho

### Example 1: block ke sire ke paas ek sikka

Khaane 1, 2, 3, 4 bhare hain aur ek aur sikka 2 par girta hai. Sabse paas ke khaali khaane 0 aur 5 hain. (2 - 0) · (5 - 2) = 6 pushes ke baad khaane 0, 1, 2, 4, 5 bhare hain aur 3 khaali hai: 0 + 5 - 2 = 3.

**Kyun ye example?** Chhed wahan nahi hota jahan sikka gira, balki ulti taraf ki jagah par hota hai.

### Brute force

Saare pushes ek ek karke khelo. S sikkon ki ek dheri ke liye ye karib S^3 / 24 pushes hain, S = 200000 par namumkin.

### Optimal

Sikke ek ek karke rakho. Khaali khaane par sikka kuch nahi leta. Agar wo bhare khaane x par girta hai, jiske sabse paas ke khaali khaane l aur r hain, to thama hua block l se r tak hota hai aur usme ek chhed hota hai. Push positions ka jod nahi badalta, to chhed l + r - x par hai. Push positions ke squares ka jod 2 badhata hai, jisse (x - l)(r - x) pushes milte hain. Dheriyon par baayein se daayein chalo aur x ke dono taraf ke khaali khaane segments banakar do stacks me rakho. Har sikka aur naye x tak ka har kadam sirf stacks ke top badalta hai.

## Code likho

Input padho, `totalPushes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:magnet-coins-push-apart-lane-run]]

Time complexity O(n log n + S), S is the number of coins hai aur extra space O(n + S) hai.

Aam galti: chhed ko x par hi chhod dena. Ye tabhi sahi hai jab x apne block ke beech me ho.

**Kram se fark na pade to achha kram chuno, aur jo nahi badalta usse nateeja nikaalo.**
