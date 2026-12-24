## Samasya

**Har hub ko shift do taaki har route ka ek sira day aur doosra night ho, aur night hubs kam se kam hon.**

```text
Input   Output
6 4     2
1 2
1 3
1 4
5 6
```

Hub 1 apne group ke har route par hai, to wahan akela wahi night karta hai. Jodi 5 aur 6 ko ek night hub chahiye. Total 2.

## Samasya samjho

- Har route ke dono siron par alag shift chahiye.
- Bina route wala hub hamesha day kar sakta hai.
- `-1` matlab kisi loop me routes ki ginti odd hai.

> **Note:** Groups ek doosre ko chhoote nahi, to har ek ka faisla alag hota hai.

## Hal tak pahuncho

### Example 1: paanch hubs ki line

Line 1-2-3-4-5 lo. Hub 1 ko side 0 do. Phir 2 ko 1, 3 ko 0, 4 ko 1 aur 5 ko 0. Side 0 me 3 hubs aur side 1 me 2 hubs, to 2 night hubs kaafi hain.

**Kyun ye example?** Dono sides ka size alag hai, to chunna padta hai ki night kaunsi side kare.

### Brute force

`n` shifts dene ke saare `2^n` tareeke aazmao. 40 hubs bhi bahut zyada hain.

### Optimal

Connected group me ek hub ki shift baaki sab tay kar deti hai, kyunki padosi alag hone chahiye. To har group me ghoomo aur routes par ulti side do. Agar koi route same side ke do hubs ko jode, to group me odd length ka loop hai aur jawab `-1`. Nahi to koi bhi side night ho sakti hai, to chhoti wali jodo. Ye har group ke liye alag karo.

## Code likho

Input padho, `fewestNightHubs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fewest-night-shift-courier-hub-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: saare groups ki dono sides jodkar aakhir me chhota total lena. Har group alag chun sakta hai, jo aksar behtar hota hai.

**Har component do rangon se rango, phir har ek me chhota rang lo.**
