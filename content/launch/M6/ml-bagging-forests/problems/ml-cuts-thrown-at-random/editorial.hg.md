## Samasya

**Diye hue random numbers se har tree ugao, har node aur column mein ek phenka hua cut, aur naye kheton ka jawab trees ke mean se do.**

```text
Input                 Output
1                     0.00000000 8.00000000
4 2 1 3 2 1 2
0 0
2 10
4 0
10 10
0 0 8 8
0.3333333 0.5000001
0.2000001 0.2000001
0.2000001 0.2000001
3 9
3.5 0
```

Column 0 ka cut yields ko poori tarah alag karta hai, isliye leaves 0 aur 8 bolte hain; khet 3 cut 3.333333 ke left mein hai aur khet 3.5 right mein.

## Samasya samjho

- Phenkne ki range node ki apni hai, isliye dono taraf hamesha koi row hoti hai.
- Random numbers node ke number se dekhe jaate hain, aur leaves ke bhi number hote hain.
- Fall 0 ho tab bhi cut hota hai: do columns akele bekaar aur saath mein perfect ho sakte hain.

> **Note:** Yahan sorting nahi chahiye, isliye ye forest saare cuts aazmane wale se jaldi train hota hai. Keemat ye hai ki akela tree khurdara hota hai.

## Hal tak pahuncho

### Example 1: teen khet, ek column

Baarish 2, 4, 8 aur yields 10, 20, 60. 0.5000001 se cut 2 + 0.5 · 6 = 5 ke paas hai, isliye 2 aur 4 left jaate hain. Wo node numbers ki row 1 padhta hai: 0.25 se cut 2.5 ke paas aata hai. Leaves 60, 10 aur 20 hain, aur baarish 3 wale khet ko 20 milta hai.

**Kyun ye example?** Doosra cut apne node ki range 2 se 4 leta hai; range 2 se 8 hoti to wo 3.5 par girta, aur baarish 3 wale khet ko 10 milta.

### Brute force

Har column ke liye rows ki lists baanto aur saare variance saade Python mein nikaalo. 20000 rows, 5 columns, 96 trees aur 4 levels par 38 million se zyada baar row dekhni padti hai, wo bhi kai baar.

### Optimal

Nodes ko list mein rakho aur bachche ant mein jodo: list mein jagah hi number hai. Node mein uski rows ki `d` cuts se ek tulna true aur false ki table deti hai. Uske column sums left ki ginti hain, aur yields guna table left ke sums hain. Fall $(S_l^2/n_l + S_r^2/n_r - S^2/n)/n$ hai. Columns ko kram mein dekho aur saaf bade fall par hi badlo.

## Code likho

Input padho, `thrown_guess` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(B · (n + q) · d · depth) hai aur extra space O(n · depth + K) hai.

Aam galti: Recursion se ugaana, pehle left side. Trees sahi lagte hain, par nodes galat random numbers padhte hain.

**Cuts ki jagah kismat tay kare, unmein se data chune, aur mean kismat ko hata de.**
