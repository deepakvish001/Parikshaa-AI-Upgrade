## Samasya

**Nested plan ka naya version kaise banaoge jo edit se bache hue saare hisse share kare?**

```text
Input                                   Output
{"bat":{"overs":5},"gym":{"reps":10}}   new 2
3                                       {"bat":{"overs":5},"gym":{"reps":10}}
set 0 bat.overs 8                       {"bat":{"overs":8},"gym":{"reps":10}}
show 0
show 1
```

Edit root aur `bat` se hokar jaata hai, isliye yahi do copy hote hain. `gym` raaste mein nahi hai, isliye dono versions mein wahi object hai, aur ginti 2 hai.

## Samasya samjho

- Spread copy `{ ...plan }` sirf upar ke level par nayi hoti hai; andar ke objects wahi rehte hain.
- Jo edit kuch nahi badalta use purana object hi lautana hai, isliye ginti 0 hoti hai.

> **Note:** share kiye hue andar ke object mein likhne se purane versions bhi badal jaate hain.

## Hal tak pahuncho

### Example 1: fielding ki jagah

`{"field":{"slip":2,"gully":1},"pads":{"pairs":4}}` lo aur `field.slip` ko 3 karo. Root par se `field` mein jao. Wahan `slip` alag hai, to naye number ke saath `field` ki copy banao. Wo alag lauta, isliye root copy karke naya `field` rakho. `pads` waise hi aage chala jaata hai.

**Kyun ye example?** do objects naye hain, ek share hua hai, aur purane plan mein ab bhi 2 hai.

### Brute force

`JSON.parse(JSON.stringify(plan))` se poora plan copy karo aur copy mein likho. Purane versions safe hain, par har edit har object copy karta hai, yahan ek number ke liye 200 tak, aur kuch share nahi hota.

### Optimal

Function ek key sambhale aur baaki path ke liye khud ko call kare. Aakhri key par number pehle se wahi ho to `plan` lautao. Upar ke level par child wahi object laute to bhi `plan` lautao. Warna hi `{ ...plan, [key]: child }` lautao. Hatana bhi aise hi hota hai, bas aakhri step par nayi copy par `delete`.

## Code likho

Input padho, `withValue` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * d * w) hai aur extra space O(q * d * w) hai.

Aam galti: ek baar root copy karke path par neeche likhte jaana; andar ke objects ab bhi purane hain.

**Raasta copy karo, baaki share karo.**
