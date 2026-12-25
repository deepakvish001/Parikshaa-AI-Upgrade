## Samasya

**Do arrays ko sire se sira jodkar result ko `k` lagbhag barabar hisson mein kaise kaatein?**

```text
Input   Output
1       2 5 8
2 2 2   2 3 9
2 5 8
2 3 9
```

Line 5 8 3 9 hai, aur do counters do-do boxes lete hain.

## Samasya samjho

- Line mein pehli van aage rehti hai, isliye pehle jodo phir kaato.
- Remainder `m % k` batata hai ki kitne counters ko ek box zyada milega.

> **Note:** `van1 + van2` numbers ko jagah ke hisaab se jodta hai; arrays ko nahi jodta.

## Hal tak pahuncho

### Example 1: saat boxes, teen counters

Vans `1 2 3 4` aur `5 6 7` lo. Line 1 se 7 hai. 7 // 3 = 2 aur 7 % 3 = 1, to sizes 3, 2, 2 hain, aur hisse `1 2 3`, `4 5` aur `6 7`.

**Kyun ye example?** extra box pehle counter ko jaata hai, aakhri ko nahi.

### Brute force

Do Python lists jodo, phir line par chalte hue har hissa slice se lo. Ye O(a + b + k) hai, par har size khud nikalna padta hai.

### Optimal

`np.concatenate` arrays ka tuple leta hai aur unhe sire se sira jodkar ek naya array deta hai; inputs waise hi rehte hain, aur khaali van kuch nahi jodti. Phir `np.array_split(line, k)` `k` arrays ki list deta hai. Length `k` ka multiple na ho to pehle `m % k` arrays ek lambe hote hain, jo dukaan ka hi niyam hai. Boxes se zyada counters hon to aakhri arrays khaali hote hain.

## Code likho

Input padho, `share_boxes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(a + b + k) hai aur extra space O(a + b) hai.

Aam galti: bache hue saare boxes aakhri counter ko dena, ya `np.split` lagana, jo barabar hisse na bane to fail hota hai.

**`concatenate` se jodo, `array_split` se kaato.**
