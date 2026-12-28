## Samasya

**Text ko cache ke saath tukdon mein padho aur bilkul wahi outputs nikaalo jo ek poore pass se aate.**

```text
Input           Output
1               10.000000
1 2 2 1 100 2   19.311335
1 1
1 0 1 0 10
0 2 0 1 20
```

Token 1 apne alag chunk mein aata hai, phir bhi uski seat 1 hai, kyunki ek token pehle se cache mein hai. Seat 0 dete to scores 0 aur 1.414 hote, -1.190 aur 1.414 nahi.

## Samasya samjho

- `past` matlab `cache_k` ke axis 1 ka size; shuru mein ye 0 hai.
- Values kabhi nahi ghumti.
- Score table `n` by `past + n` hai, isliye aksar square nahi hoti.

> **Note:** Score sirf do seats ki doori par tika hai. Naya chunk phir 0 se shuru ho, to paas wala word aisa lagta hai jaise wo pehle khada ho ya bahut door ho.

## Hal tak pahuncho

### Example 1: teen ke baad do ka chunk

Cache mein 3 tokens hain aur 2 naye aate hain. Unki seats 3 aur 4 hain. Pehla naya token columns 0 se 3 dekh sakta hai, doosra 0 se 4. Call ke baad cache mein 5 keys hain, isliye agle token ko seat 5 milegi.

**Kyun ye example?** Isse dikhta hai ki seats aur mask dono cache ki lambai se shuru hote hain.

### Brute force

Har naye token ke liye poora text dobara padho. 1,500 tokens par ek-ek word jodne ke liye hazaar se zyada pass dohraane padte hain.

### Optimal

`past` cache se lo. Nayi queries aur keys ko seat `past` se aage ghumao, keys aur values jodo, aur sirf nayi rows ke scores nikaalo. `j > past + i` ho to column `j` band karo, row ka sabse bada score ghatao aur softmax lo. Jude hue arrays hi naya cache hain.

## Code likho

Input padho, `read_chunk` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(H n (past + n) d) for a chunk hai aur extra space O(H n (past + n)) hai.

Aam galti: Har call par judi hui saari keys ko ghuma dena. Purani keys baar baar ghumti hain, aur koi error nahi aata: shapes sab sahi rehti hain.

**Jo cache mein hai wo ho chuka; seat sirf naye tokens ko chahiye, aur wo memory ke baad se milti hai.**
