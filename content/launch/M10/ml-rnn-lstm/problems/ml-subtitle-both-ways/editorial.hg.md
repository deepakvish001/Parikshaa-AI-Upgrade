## Samasya

**Har asli word ko do readers se scores do, ek jisne us word tak ke words dekhe aur ek jisne us word se ant tak ke dekhe.**

```text
Input         Output
1             8.377536 0.363399 0.179726
2 3 1 1 1 1   10.604303 0.000000 0.000000
3 1
1 0 0
2 50 50
1
0.5
0
1
1
0
1
10
```

Row 1 ke pehle word par dono readers ke paas 0.761594 hai, aur V unhe 1 aur 10 ka weight deta hai, jisse 8.377536 aata hai.

## Samasya samjho

- Word ki dono states mein wo word khud bhi shaamil hai.
- Dono readers ki state sizes alag ho sakti hain, isliye `V` mein `F+B` rows hain.
- Padding sirf asli words ke baad hai, aur `T` un sabse chauda ho sakta hai.

> **Note:** Two-way reader ko pehle poora sentence chahiye. Ye taiyaar subtitle par nishaan lagane ke liye theek hai, live agla word guess karne ke liye nahi.

## Hal tak pahuncho

### Example 1: chaude batch mein chhoti row

T = 4 lo aur ek row jisme asli words p, q aur phir padding ho. Sab kuch paltne par pad, pad, q, p milta hai: doosra reader do bekaar numbers se shuru karega. Sirf asli hissa paltne par q, p, pad, pad milta hai, jo sahi shuru hota hai. Uski states q aur p ki hain, isliye dobara palat kar p aur q par lagti hain.

**Kyun ye example?** Chhoti row mein hi poora palatna fail hota hai, jabki poori rows galti ko chhupa leti hain.

### Brute force

Har row par akele chalo, ek baar aage aur ek baar peeche. Ye sahi hai par limits par plain Python mein crores chhote steps lagte hain.

### Optimal

Ek index table banao: row ke andar jagah t length - 1 - t se leti hai aur padding mein t se. Isi se input palto aur, kyunki do baar paltne se kuch nahi badalta, isi se states wapas palto. Ek hi batch pass dono readers ke kaam aata hai. Aakhri axis par jodo, `V` se multiply karo, aur padding par zeros rakho.

## Code likho

Input padho, `both_ways` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N T (F + B)^2) hai aur extra space O(N T (F + B)) hai.

Aam galti: Poori padded row palat dena. Poori lambai wali rows sahi rehti hain, isliye barabar lengths wala test ise kabhi nahi dikhata.

**Har row apne ant se palatti hai, batch ke ant se nahi.**
