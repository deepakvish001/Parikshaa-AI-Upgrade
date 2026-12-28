## Samasya

**Har limit ke liye plain photo aur strips mein se chuno, bytes gino, aur batao ki error per pixel kitna hai.**

```text
Input       Output
1           0 0 3.227486
3 4 1 1 4   1 8 1.443376
6 8 0 0     1 8 1.443376
0 0 3 4     -1 12 0.000000
0 0 0 0
7 8 11 12
```

Ek strip ko 8 bytes chahiye. Limit 8 aur 11 dono mein ek strip aati hai, kyunki doosri ke liye 16 chahiye, aur 12 bytes plain photo ke liye kaafi hain.

## Samasya samjho

- Ek strip mein $1 + m + n$ numbers hain.
- Zyada se zyada $\min(m, n)$ strips ke baad picture exact hai.
- Ek photo ke saare errors singular values ki ek hi list se aate hain.

> **Note:** Strips tabhi faydemand hain jab $k$, $m n / (1 + m + n)$ se kaafi kam ho. 250 x 240 pixels aur har number ka ek byte ho to ye lagbhag 122 strips hai.

## Hal tak pahuncho

### Example 1: teen strengths wali chhoti photo

Maano 6 x 8 photo ke singular values 90, 12 aur 5 hain. Strip mein 1 + 6 + 8 = 15 numbers hain, plain photo mein 48. Do strips 30 ki hain. Bacha $5^2 = 25$, isliye error per pixel √(25 / 48) = 0.7217 hai.

**Kyun ye example?** Yahan do strips 48 mein se 18 numbers bachati hain, aur error ek grey step se kam hai.

### Brute force

Har limit ke liye picture banao aur saare pixels milao. 60000 pixels aur 20000 limits par ye 1.2 billion steps hain, strips jodne se pehle hi.

### Optimal

Sabse achhi strips sabse strong singular layers hain. Layers right angle par hain, isliye unki strengths ke squares seedhe jud jaate hain. $k$ strips ka squared error $s_{k+1}^2 + s_{k+2}^2 + \dots$ hai. Squares ko ant se ek baar jod lo. Phir har limit ko $k$ ke liye ek division aur ek look-up chahiye.

## Code likho

Input padho, `strip_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m · n · min(m, n) + q) hai aur extra space O(m · n + q) hai.

Aam galti: Ginti mein strength bhool jaana, ya limit ko un strips se bhar dena jo kuch nahi badalti.

**Bytes ginti se aate hain, error un strengths se jo tumne nahi bheji.**
