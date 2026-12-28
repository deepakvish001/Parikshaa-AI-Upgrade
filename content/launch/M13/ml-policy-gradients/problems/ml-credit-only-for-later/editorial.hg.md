## Samasya

**Har asli move ko apne game mein us se aage ke points do, aur unse log chances ko tolo.**

```text
Input             Output
1                 4.00000000
1 4 0.5           3.00000000
3
2 0 4 4
-1 -0.5 -2 -0.3
```

Teeno asli credits 3, 2 aur 4 hain, isliye loss (3 + 1 + 8) / 3 = 4 hai. Kharab program khaali cell ka 4 andar aane deta hai aur 5.67 kehta hai.

## Samasya samjho

- Ek row ek game hai, aur uski length batati hai ki wo kahan khatam hota hai.
- Ant ke baad wale cells mein koi bhi number ho sakta hai, bade bhi.
- Mean saari asli moves ka ek saath hai, game ek ek karke nahi.

> **Note:** Mask program mein tha, isi liye bug aasani se chhoot jaata hai: loss saaf dikhta tha, uske andar ke credits nahi the.

## Hal tak pahuncho

### Example 1: do moves ka game

Points 1 aur 2, phir ek khaali cell mein 10; gamma 0.5. Sahi credits doosri move ke liye 2 aur pehli ke liye 1 + 0.5 · 2 = 2 hain. Jo safar 10 se shuru ho, wo 2 + 5 = 7 aur 1 + 3.5 = 4.5 deta hai.

**Kyun ye example?** Isse dikhta hai ki ek khaali cell apne se pehle ki har move bigaad deta hai.

### Brute force

Har move ke liye baad ke points gamma ki powers ke saath jodo. 1,000 moves ke game mein 500,000 jod lagte hain, aise 40 games mein 20 million.

### Optimal

Lengths se asli cells ka mask banao, aur points ki ek copy jisme baaki saare cells 0 hon. Phir aakhri column se pehle tak chalo aur har game ka ek running credit rakho: apne points plus gamma guna uske baad ka credit. Jab tak safar game ke ant ke baad wale cells mein hai, running credit 0 rehta hai, jaisa hona chahiye. Mask loss aur moves ki ginti ke liye ek baar aur chahiye.

## Code likho

Input padho, `race_loss` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(b T) hai aur extra space O(b T) hai.

Aam galti: Sirf log chances wale product par mask lagana. Tab tak khaali cells ke numbers asli credits mein beh chuke hote hain.

**Points ko sum chalne se pehle saaf karo, baad mein nahi.**
