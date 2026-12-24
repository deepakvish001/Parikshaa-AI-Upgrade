## Samasya

**Sabse kam paise me saare gaon jodo jab saari signed sadkon ka paisa dena hi hai.**

```text
Input     Output
4 5       16
1 2 9 1
2 3 4 0
1 3 5 0
3 4 3 0
2 4 8 0
```

Signed sadak 9 ki hai aur 1 aur 2 ko jodti hai. Baaki me 3 kharcha 3 aur 4 ko jodta hai, 4 kharcha 3 ko signed group se, aur sab jud jaata hai. Total 16.

## Samasya samjho

- `s = 1` matlab sadak pakka repair hogi aur paisa lagega.
- Signed sadkein loop bana sakti hain; paisa phir bhi lagta hai.
- `-1` matlab koi gaon kabhi nahi jud sakta.

> **Note:** Signed sadak madad bhi karti hai, kyunki wo gaon jod deti hai jinhe phir doosri sadkon se jodne ki zaroorat nahi.

## Hal tak pahuncho

### Example 1: do signed tukde

5 gaon lo, signed sadkein 1-2 (kharcha 7) aur 3-4 (kharcha 2), unsigned 2-3 (kharcha 5), 1-4 (kharcha 6) aur 4-5 (kharcha 1). Signed ke 9 do. Phir 1 wali lo, phir 5 wali. 6 wali loop banayegi. Total 15.

**Kyun ye example?** Dono signed sadkein bane-banaye groups ki tarah kaam karti hain, aur unki wajah se ek unsigned sadak bekaar ho jaati hai.

### Brute force

Signed ka paisa do, groups par label lagao, phir baar baar saari sadkein dekh kar do labels ke beech sabse sasti lo. Ye O(n · m) hai.

### Optimal

Signed ka kharcha fix hai, isliye chunna sirf baaki me hai. Pehle har signed sadak ke ends union karo. Har group ab ek jagah hai. In jagahon par normal greedy chalta hai: unsigned sadkein saste se lo aur ek hi group ke andar wali chhodo. Ant me ek group bache to safal.

## Code likho

Input padho, `totalRepair` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:signed-contract-roads-then-con-run]]

Time complexity O(m log m) hai aur extra space O(n + m) hai.

Aam galti: signed sadak ka paisa tabhi jodna jab wo do alag groups jode. Loop wale contract ka paisa bhi lagta hai.

**Forced edges koi choice karne se pehle disjoint set me daalo.**
