## Samasya

**Har code ki jagah sabse paas wali mohar rakho aur losses, daraaz ka use aur dono gradients nikalo.**

```text
Input        Output
1            0 1
2 3 1 0.50   1.00000000 0.50000000 2.00000000
1.000        0.60000000
3.000        0.30000000
0.000        -1.00000000
2.000        -1.00000000
9.000        0.00000000
0.100
-0.200
```

Code 1 un mohar ke theek beech hai jinki values 0 aur 2 hain, isliye chhota number jeetta hai. Dono codes apni mohar se 1 door hain, isliye daraaz loss 1 hai aur wafadari loss 0.5.

## Samasya samjho

- Bar gradient ko rokta hai, isliye barabar squares bhi alag cheezon ko hilate hain.
- `G` mein decoder ka gradient pehle se hai; use phir `n` se divide nahi karte.
- Busy count 1 hota hai jab ek mohar saara kaam kare, aur `m` jab sab barabar use hon.

> **Note:** Training mein busy count 1 ki taraf gire to daraaz ka zyadatar hissa bekaar pada hai. Isi collapse par log nazar rakhte hain.

## Hal tak pahuncho

### Example 1: teen codes, ek pasandeeda mohar

Codes 0, 1 aur 5, mohar 2 aur 4. Codes 0 aur 1 mohar 2 chunte hain, code 5 mohar 4. Squared distances 4, 1 aur 1 hain, isliye daraaz loss 2 hai. Mohar 2 ka gradient 2 x (2 + 1) / 3 = 2 hai.

**Kyun ye example?** Ek mohar do codes ka kaam karti hai, isliye uska gradient sum hona chahiye.

### Brute force

Saare pairs loop mein milao. 5,000 codes aur 4 numbers wali 1,000 mohar par ye 20 million farq hain, plain Python mein bahut saare dheeme steps.

### Optimal

Square kholo: |z|^2 - 2 z.e + |e|^2. Pehla hissa har mohar ke liye same hai, isliye chhod do. Beech ka hissa saare pairs ke liye ek matrix product hai, aur har row ki pehli sabse chhoti value jawab hai. Phir sirf gaps z - q rakho. Unke squares dono losses dete hain, gaps codes ka gradient dete hain, aur jodne wala scatter unka negative mohar tak bhejta hai.

## Code likho

Input padho, `use_drawer` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n m k) hai aur extra space O(n m) hai.

Aam galti: `s` mein dohraye numbers ke saath `grad[s] += ...` likhna. NumPy bina kisi error ke sirf ek jodna rakhta hai.

**Chunne ka slope nahi hota, isliye saaf batao ki kaunsa hissa kise hilata hai.**
