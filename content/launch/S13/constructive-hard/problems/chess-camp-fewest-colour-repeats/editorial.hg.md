## Samasya

**Pehla round tay hai; poora round robin aise plan karo ki colour repeats sabse kam hon.**

```text
Input   Output
4       2
4 1     4 1 2 3
2 3     2 4 3 1
        4 3 1 2
```

Chaar bachchon ko kam se kam 4 - 2 = 2 repeats chahiye, aur print kiye plan me 2 hain.

## Samasya samjho

- Colour repeat ek bachche ke lagataar do rounds ke beech gina jaata hai.
- Pehla round diya hua hai: jodiyan bhi aur colours bhi.
- Koi bhi best plan chalega.

> **Note:** Bina repeat wale bachche ke saare colours sirf uske pehle colour se tay ho jaate hain.

## Hal tak pahuncho

### Example 1: circle me chhe bachche

Jagah 0 se 4 circle par rakho aur jagah 5 beech me. Round 0 me 5-0, 1-4, 3-2 hain, white pehle. Round 1 me 1-5, 2-0, 4-3 hain. Jagah 1 ko do baar white mila aur jagah 0 ko do baar black: 2 repeats. Baaki chaar jagahon ka colour badla.

**Kyun ye example?** Isse dikhta hai ki circle ki jagah side badalti hai, aur parity ka niyam lagbhag saare colours badalta rehta hai.

### Brute force

Har opponent aur colour try karo, repeats ki limit badhate hue. Karib 8 bachchon ke baad ye namumkin hai.

### Optimal

Bina repeat aur same pehle colour wale do bachchon ke colours har round me same hote hain, to wo kabhi nahi mil sakte. Isliye zyada se zyada do bachche bina repeat ke hain, aur total kam se kam `n - 2` hai. Round `r` me beech wala jagah `r` se khele, aur `r + t`, `r - t` se. `r` badhne par jagah ki doori `t` ek se badalti hai, isliye `t` ki parity wale colours badalte rehte hain. Beech ke alawa har jagah zyada se zyada ek baar repeat karti hai, aur ek jagah kabhi nahi. Isse `n - 2` milta hai. Aakhir me jagahon ko naam do taaki round 0 notice board ho.

## Code likho

Input padho, `planCamp` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:chess-camp-fewest-colour-repea-run]]

Time complexity O(n^2) hai aur extra space O(n^2) hai.

Aam galti: har game me `r + t` ko white dena. Tab bachcha kai rounds tak ek hi colour rakhta hai.

**Pehle sabit karo ki total kitna chhota ho sakta hai, phir wo schedule dhoondho jisme lagbhag sab kuch badalta rahe.**
