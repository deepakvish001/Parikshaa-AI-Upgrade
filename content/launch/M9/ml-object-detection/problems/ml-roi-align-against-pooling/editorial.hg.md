## Samasya

**Wahi boxes feature map se do tareekon se padho: round kiye bins ki sabse badi value se, aur asli bins ke points ke mean se.**

```text
Input             Output
1                 7.00000000 7.00000000
1 2 3 1 4 1 2 1   3.75000000 4.00000000
1 2 4
5 7 3
2 2 10 6
```

Round kiye box mein do bins ke liye teen columns hain, isliye dono beech wala column lete hain. Asli box ke points chaar cells ke theek beech mein hain, jinke mean 3.75 aur 4 hain.

## Samasya samjho

- `x` columns ka hai aur map ka aakhri axis hai.
- Cell ki value uske beech mein hoti hai, kinare se aadha cell baad.
- Box ka kinara theek cell ki line par ho to aur round nahi hota.

> **Note:** Stride 16 par aadhe cell ki rounding galti photo mein 8 pixels hai, door ki car ka poora pahiya.

## Hal tak pahuncho

### Example 1: chaar cells ki ek row

Cells 0, 10, 20, 30 aur box 1.25 se 2.25 tak, ek bin, ek point. Point 1.75 par hai, jo beech se ginne par jagah 1.25 hai: 10 aur 10 ka chauthai, yaani 12.5. Pooling cells 1 aur 2 tak round karke 20 kehti hai.

**Kyun ye example?** Isme aadha cell aur rounding dono ek hi line mein dikhte hain.

### Brute force

Har bin ko alag se chaar loops mein bharo. 60 boxes, 8 channels, 49 bins aur 64 points par ye Python mein 1.5 million interpolations hain.

### Optimal

Row ki jagah column par nirbhar nahi, isliye do chhoti lists nikaalo. Har jagah ke liye neeche wala cell beech, upar wala aur fraction rakho. Pehle poori rows milao, phir us result ke columns; saare channels saath chalte hain. Aise reshape karo ki ek bin ke points ke apne axes hon, aur mean lo. Pooling mein bin ki seemayein whole-number division hain, aur har bin ek slice hai.

## Code likho

Input padho, `region_two_ways` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(R C (out_h out_w s^2 + H W)) hai aur extra space O(R C out_h out_w) hai.

Aam galti: Aadha cell ghataye bina point par map padh lena. Sapaat map ise chhupa deta hai; koi bhi dhalaan dikha deti hai.

**Jab tak zaroori na ho round mat karo, aur yaad rakho ki cell ka beech kahan hai.**
