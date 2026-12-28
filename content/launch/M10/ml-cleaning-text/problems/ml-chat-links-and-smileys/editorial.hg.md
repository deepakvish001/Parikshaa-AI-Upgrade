## Samasya

**Message ke har link aur har smiley ko ek tay word se badlo aur dono gino.**

```text
Input                                                        Output
2                                                            1 1
Notes yahan: https://padho.in/ch4, dekh lo! {1F64F}{1F3FD}   Notes yahan: <url>, dekh lo! <emoji>
Kal test hai {1F602}{1F602} WWW.padho.in                     1 2
                                                             Kal test hai <emoji><emoji> <url>
```

Link comma se pehle ruk jaata hai, kyunki ant ka comma vaakya ka hai. Skin tone wale jude haath do code points hain par smiley ek hai.

## Samasya samjho

- Link space par khatam hota hai, aur bilkul ant ke sirf wahi chaar marks wapas milte hain.
- Smiley ek hi baar gina jaata hai, chahe usme kitne bhi points hon.
- Jis joiner ke baad kuch nahi, wo saadharan text hai.

> **Note:** Is step ke baad model ko dikhta hai "yahan ek link aaya", jo kaam ka hai, na ki hazaar addresses jo ek ek baar aate hain.

## Hal tak pahuncho

### Example 1: photo wala ek message

`www.pic.in/7! {2764}{FE0F}{1F602}` lo. Link: space tak ye `www.pic.in/7!` hai, aur `!` wapas jaata hai. Smileys: `2764` aur `FE0F` ek unit hai, `1F602` doosra, aur beech mein joiner nahi. Result: `<url>! <emoji><emoji>`, ginti 1 aur 2.

**Kyun ye example?** Isme wapas diya hua mark, ek helper point aur saath saath do smileys hain.

### Brute force

Index le kar chalo aur har jagah haath se check karo. Ye utna hi tez hai, par sahi karne ke liye kai chhote cases hain.

### Optimal

Rule ko pattern ki tarah likho. Link ek shuruaat hai, phir `[^ ]*`, phir ek character jo na space hai na un marks mein se: yahi aakhri hissa marks wapas deta hai aur khaali link ko bhi mana karta hai. Unit ek point aur uske helpers hain, aur smiley ek unit hai jiske baad joiner aur unit baar baar aate hain. Links pehle badlo.

## Code likho

Input padho, `mask_chat` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Smileys pehle badalna. Tab link ke andar ka smiley bhi gin liya jaata hai, jabki link use nigal leta hai.

**Pehle links, phir sabse lamba smiley, har ek ki jagah ek word.**
