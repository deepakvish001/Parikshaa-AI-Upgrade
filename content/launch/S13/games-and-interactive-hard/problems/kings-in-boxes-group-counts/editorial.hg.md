## Samasya

**"Is group me kitne raja hain?" wale 256 sawaalon se 1000 tak boxes ka maal pata karo.**

```text
Input   Output
5       10110
10110
```

Box 1, 3 aur 4 me raja hai, to string 10110 hai. Itne kam boxes par har tareeka limit me aa jaata hai.

## Samasya samjho

- Jawab ek ginti hai, sirf haan ya na nahi.
- 256 ki limit har n ke liye hai, to mushkil sirf zyada boxes par hai.
- Saare sawaal pehla jawab aane se pehle hi tay ho sakte hain.

> **Note:** Plan aise groups ki list hai jinke jawab har box ko tay kar dete hain. Hum chhote plans se bade plans banate hain.

## Hal tak pahuncho

### Example 1: paanch boxes, chaar sawaal

Saare boxes poochho, phir {3, 4}, phir {2, 4, 5}, phir {2, 3}. Filling 01011 lo: jawab 3, 1, 3, 1 hain. Aakhri do ka jod 4 hai. Ye 2 · box 2 + (box 3 + box 4) + box 5 hai, to 2 · box 2 + box 5 = 3. Matlab box 5 aur box 2 dono 1 hain. Phir box 4 = 3 − 1 − 1 = 1, box 3 = 0, aur total se box 1 = 0.

**Kyun ye example?** Isse dikhta hai ki jod ki parity ek aur box ka kharcha kaise uthati hai.

### Brute force

Har box alag se poochho. Ye 1000 sawaal hain, karib chaar guna zyada. Aadha karke jaldi rukne wala tareeka bhi kuch sau sawaal leta hai.

### Optimal

Maano ek plan T sawaalon me N boxes nikaalta hai, aur uska pehla group sab kuch hai. Ise do hisson par lagao aur T − 1 extra boxes jodo. Pehle sab kuch poochho, phir doosra hissa; us jawab ko s kaho. Baaki har group ke liye A = X + Y + ek extra box poochho, aur B = X + (doosra hissa bina Y ke). Tab A + B = 2X + s + extra. Parity se extra box milta hai, phir X, phir Y. Pehle sawaal me se s aur extras hatao to pehle hisse ke raja milte hain. Ab dono hisson ke paas chhote plan ke saare jawab hain; unhe isi tarah kholo. Sizes 1, 2, 5, 13, 33, 81, 193, 449, 1025 badhte hain, aur 1025 boxes ko 256 sawaal chahiye. n se upar ke boxes chhod do.

## Code likho

Input padho, `findKings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kings-in-boxes-group-counts-run]]

Time complexity O(T · n), T = 256 hai aur extra space O(T · n) hai.

Aam galti: ye bhoolna ki total me extra boxes bhi gine jaate hain.

**Agar jawab ki parity pehle se pata hai, to ek bit barbaad ho raha hai: wahan ek naya unknown rakho.**
