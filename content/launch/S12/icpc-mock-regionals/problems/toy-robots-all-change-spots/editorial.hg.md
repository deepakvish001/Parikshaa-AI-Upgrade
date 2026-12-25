## Samasya

**Har robot ko naye spot par bhejo taaki saare steps milakar theek K hon, ya batao ki nahi ho sakta.**

```text
Input   Output
3       10 9 4 5 6 3 8 7 2 1
10 40   2 3 4 1 6 5
6 8     -1
3 2
```

Pehle case me robot 1 aur 10 swap karte hain, 18 steps, robot 2 aur 9 ke 14, aur baaki chhe ke 8 steps, kul 40.

## Samasya samjho

- Jawab me har robot ka naya spot kram se likha hota hai.
- Koi number apne index par nahi baith sakta.
- Sahi jawab kai hote hain.

> **Note:** Right ki taraf har step ke badle left ka ek step hota hai, isliye K even hai. Har robot chalta hai, to K kam se kam n hai, aur n odd ho to kam se kam n+1. Robots ko jitna door ho sake bhejne par n²/2 (round down) milta hai.

## Hal tak pahuncho

### Example 1: ek case jahan ends swap karna jaal hai

8 robots aur 16 steps lo. Ends swap karne me 14 lagte hain aur 6 robots ke liye 2 steps bachte hain, par 6 robots ko kam se kam 6 chahiye. Isliye pehle spot 7 aur 8 swap karo, kharch 2. Ab 6 robots ko 14 chahiye, jo unke orders try karke milta hai, jaise 5 4 6 2 1 3.

**Kyun ye example?** Isse dikhta hai ki greedy chaal ko dekhna padta hai ki andar ke liye kya bacha.

### Brute force

Saare arrangements try karo aur dono rules check karo. Ye n factorial kaam hai aur 10 robots ke aas paas hi band ho jaata hai.

### Optimal

Maano m spots bache hain. Agar K zyada se zyada 2m-2 hai, to K-m+2 spots ka block rotate karo, kharch 2(K-m+2)-2, aur baaki spots ko jodon me swap karo, har spot ka ek step. Total theek K banta hai. Warna dono ends swap karo, kharch 2m-2, agar andar ke m-2 spots bacha hua kharch kar sakte hain. Na kar sakein, to aakhri do spots ko 2 steps me swap karo aur dobara dekho. Jab 7 ya kam spots bachein, to unke saare orders try karo.

## Code likho

Input padho, `newSpots` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:toy-robots-all-change-spots-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Andar ke sabse chhote total ko dekhe bina ends swap karna, ya bhoolna ki K aur n² 32 bits me nahi aate.

**Pehle sabse chhota aur sabse bada total jaano, aur bache hue kaam ko usi range me rakho.**
