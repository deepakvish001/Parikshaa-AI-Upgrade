## Samasya

**String ke zyada se zyada `width` characters copy karke bhi sahi string kaise chhodein?**

```text
Input        Output
2            [HIST] 4 5
4 HIST-204   [SCI] 0 4
3 SCI
```

`HIST-204` mein aath characters hain aur sirf chaar ki ijazat hai, isliye label `HIST` hai, chaar kho gaye, aur paanch bytes badle. `SCI` mein teen characters hain aur width teen hai, to kuch nahi khota.

## Samasya samjho

- `width` characters ki limit hai, end mark ki nahi: end mark ek byte extra hai.
- Badle hue bytes hamesha copy kiye characters se ek zyada hote hain.

> **Note:** width `0` par bhi ek byte likha jaata hai, end mark.

## Hal tak pahuncho

### Example 1: chaude label mein chhota word

`dst` `#` se bhara hai, word `GK` hai aur width `5`. Loop `G` aur `K` copy karta hai, phir source mein `'\0'` dekh kar `i = 2` par rukta hai. Wo `dst[2] = '\0'` likhta hai. Teen bytes badle, baaki `#` waise hi rahe.

**Kyun ye example?** yahan source width se pehle khatam hota hai, aur kai copies yahin galat hoti hain.

### Brute force

Saari `width` positions par loop chalao aur andar check karo ki source khatam ho chuka ya nahi. Chal jaata hai, par jin bytes ko chhodna tha unmein likh dena aasaan hai.

### Optimal

`i < width` aur `src[i] != '\0'` tak loop chalao aur ek ek character copy karo. Loop rukne par `i` copy kiye characters ki ginti hai, to `dst[i] = '\0'` label band kar deta hai. Phir `src + i` se uske end mark tak gino, ye khoye hue characters hain. Dono loops milkar source ek baar padhte hain.

## Code likho

Input padho, `copyLabel` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: end mark `dst[width]` par likhna; chhote code mein label ke andar `#` characters reh jaate hain.

**String copy tabhi poori hoti hai jab uska end mark likh diya jaaye.**
