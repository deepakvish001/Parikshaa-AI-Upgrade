## Samasya

**Aise program ko theek karo jo poore batch ka gradient tukdon se banata hai, taaki batwara farq na daale aur bina label wali rows na ginein.**

```text
Input           Output
1               0.743147
4 1 1 2 2 0.1   0.100000
3 1             0.000000
1               0.166667 -0.166667
2               -0.166667 0.166667
9
4
1
0
0 0
0 0
0 0 -1 1
```

Teen trays par label hai, isliye har sum 3 se divide hota hai. Kharab program pehle har tukde ka mean leta hai, aur tab doosre tukde ki akeli tray ka wazan pehle tukde ki do trays jitna ho jaata hai.

## Samasya samjho

- `sizes` kaam ka batwara batata hai, loss ka nahi.
- Mean poore batch ki label wali trays par hai, sab trays par nahi.
- Penalty trays par bilkul nirbhar nahi karti.

> **Note:** Is tareeke ko gradient accumulation kehte hain. Isse chhoti machine par bade batch ka step milta hai.

## Hal tak pahuncho

### Example 1: ek number wale gradients ke do tukde

Pehle tukde mein row gradients 2, 4 aur 6 hain, doosre mein sirf 12. Sum 24 aur ginti 4 hai, isliye mean 6 hai. Tukdon ke means 4 aur 12 hain, aur unka mean 8: galat, kyunki akeli row ko teen guna wazan mil gaya.

**Kyun ye example?** Tukde barabar hon to dono tareeke ek hi jawab dete hain, isliye galti zyada din chhupi rehti hai.

### Brute force

Tukdon ko chhodo aur label wali rows par loops se ek ek karke chalo. Ye sahi hai par dheema, aur batata hai ki jawab kya hona chahiye.

### Optimal

Yahan teen galtiyan chhupi hain. Pehli, mean har tukde ke andar liya gaya hai: sums jodo, label wali rows gino aur ant mein ek baar divide karo. Doosri, index `-1` ka matlab aakhri class hai, isliye ignore hui row bhi gradient peeche bhejti hai: uski row ko 0 karo. Teesri, penalty har tukde mein judti thi; pehli marammat ke baad use division ke baad ek hi baar jodna hai.

## Code likho

Input padho, `step_gradient` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · h · (d + k)) hai aur extra space O(largest piece · (d + h + k) + d · h + h · k) hai.

Aam galti: Division theek karke penalty ko loop ke andar chhod dena. Tab tukdon ki ginti jawab badal deti hai.

**Tukdon mein sum karo, ant mein ek baar divide karo.**
