## Samasya

**Chhote buffer mein lambi line tukde tukde kaise banayein aur phir bhi uski poori length pata rahe?**

```text
Input                     Output
1                         20 [07 Asha: Pune>Nashik] full
40 7 2 Asha Pune Nashik
```

`07 Asha: Pune>Nashik` mein 20 characters hain. Buffer 40 bytes ka hai, to poori line store hoti hai aur word `full` hai.

## Samasya samjho

- `size` mein `'\0'` bhi gina jaata hai, isliye zyada se zyada `size - 1` characters store hote hain.
- Return hone wala number `size` par depend nahi karta.

> **Note:** `full` ka matlab hai ki return hui length `size` se chhoti hai.

## Hal tak pahuncho

### Example 1: beech mein cut

`size` 9, seat 4, naam `Om`, stops `Goa` aur `Puri` lo. Pehli call `04 Om:` likhti hai aur 6 return karti hai, 3 ki jagah bachti hai. Agla tukda ` Goa` 4 characters chahta hai: unme se do aur `'\0'` fit hote hain, aur call 4 return karti hai, to length 10 hai. Ab jagah nahi bachi. Tukda `>Puri` sirf gina jaata hai, aur length 15 ho jaati hai.

**Kyun ye example?** chhapa hua text stop ke andar ruk jaata hai, jabki number poori line ka hai.

### Brute force

Sab kuch `strcat` se bade buffer mein jodo aur shuru ka hissa `out` mein copy karo. Answer sahi hai, par har `strcat` pehle line ke ant tak chalta hai. 400000 stops par ye bahut slow hai.

### Optimal

`need` rakho, yaani ab tak ki line ki length. Jab tak `need < size`, `out + need` aur jagah `size - need` do. Warna `NULL` aur 0 do. Har baar `snprintf` ka return `need` mein jodo. `size - need` negative ho sakta ho to use unsigned mein kabhi mat nikalo: wo bahut bada ban jaata hai aur agli call buffer ke bahar likhti hai.

## Code likho

Input padho, `route_line` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(length) hai aur extra space O(1) hai.

Aam galti: `strlen(out)` return karna, jo kata hua hissa bhool jaata hai.

**`snprintf` batata hai ki use kitna chahiye tha, sirf ye nahi ki usne kitna likha.**
