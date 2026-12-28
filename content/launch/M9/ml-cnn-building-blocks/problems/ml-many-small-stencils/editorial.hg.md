## Samasya

**Chhote convolutions ka stack chalao, har ek ke baad ReLU, result ko pool karo, aur uska view aur weights ek bade kernel se compare karo.**

```text
Input                Output
1                    1 1 2
1 3 5 2              8.0000 6.0000
1 1                  5 18 25
1 2 5 0 3
4 4 1 2 0
0 3 3 6 1
0 0 0 -1 1 0 0 0 0
0
0 0 0 0 1 0 0 2 0
-1
```

Do layers 5 by 5 pixels dekhti hain, 9 + 9 = 18 weights ke saath; us size ke ek kernel mein 25 hote hain.

## Samasya samjho

- Zeros ka border rows aur columns bachata hai, isliye layers aaram se ek ke upar ek lagti hain.
- View har layer par 2 badhta hai: 3, 5, 7, 9.
- `small` beech ke channel counts par depend karta hai, `big` sirf pehle aur aakhri par.

> **Note:** Kam weights ka vaada nahi hai. Beech mein bahut channels hon to chhota stack bade kernel se mehnga ho sakta hai; formula batata hai, andaaza nahi.

## Hal tak pahuncho

### Example 1: paanch pixels ki ek row

Layer 2 ke baad ki ek jagah pichhli layer ki jagah 2, 3, 4 padhti hai. Jagah 2 pixels 1, 2, 3 padhti hai aur jagah 4 pixels 3, 4, 5. Milakar pixels 1 se 5, na ki 6, kyunki windows overlap karti hain.

**Kyun ye example?** Isse wo 2 dikhta hai jo har layer jodti hai: har taraf ek pixel.

### Brute force

Har jagah, channel aur weight par loop. Sabse bade test ko 40 million se zyada multiplications chahiye, seedhe Python ke liye bahut zyada.

### Optimal

Maps ke chaaron taraf zeros ka border lagao, `sliding_window_view` se saari windows lo, aur channel axis ko jagahon ke peeche le jao. Ab table ki har row mein wo I · 9 numbers hain jo ek jagah padhti hai, aur kernels ke saath ek matrix product saare outputs deta hai. Zero se neeche kaato, aage badho. Pool jodon mein reshape aur maximum hai.

## Code likho

Input padho, `small_stack` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(sum of O I H W) hai, har layer par ek matrix product, aur extra space O(I H W) hai.

Aam galti: Layers ke beech ka ReLU chhod dena. Do linear layers milkar ek hi linear layer hain, isliye stack se kuch nahi milta.

**Chhote kadam, har ek ke baad ek mod, ek bade kadam jitna door dekhte hain aur kam mein zyada seekhte hain.**
