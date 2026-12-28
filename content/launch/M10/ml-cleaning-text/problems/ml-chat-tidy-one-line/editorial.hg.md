## Samasya

**Ek chat line ko small letters mein likho, list ke nishaan hata kar aur words ke beech ek ek space rakh kar.**

```text
Input                       Output
2                           "kal milte hain theek"
",?"                        "chai laao"
"Kal  MILTE hain, theek?"
"!"
"  chai LAAO!  "
```

`Kal  MILTE hain, theek?` mein comma `hain` ke baad doosra space ban jaata hai aur question mark ant ka space. Split aur join ke baad `kal milte hain theek` bachta hai.

## Samasya samjho

- `marks` har case mein badalta hai, isliye use hamesha dekho.
- List ka nishaan space banta hai. Wo delete nahi hota.
- Jawab khaali ho sakta hai, aur wo sahi jawab hai.

> **Note:** Ye chhota step lagbhag har text model ka pehla step hai. `Kal`, `kal` aur `kal,` alag rahe to model ko ek hi word teen baar seekhna padta hai.

## Hal tak pahuncho

### Example 1: doodhwale ka jawab

Text ` Doodh,DAHI ` lo aur mark `,`. Small letters mein ye ` doodh,dahi ` hai. Comma space ban jaata hai: ` doodh dahi `. Words `doodh` aur `dahi` hain, isliye jawab `doodh dahi` hai.

**Kyun ye example?** Comma ke paas koi space nahi hai, isliye use delete karne par galat word `doodhdahi` banta.

### Brute force

Ek ek character par chalo aur yaad rakho ki gap khula hai ya nahi. Ye sahi aur tez hai, bas likhne mein lamba hai aur galti jaldi hoti hai.

### Optimal

Nishaan space ban gaye to sirf words maayne rakhte hain. Bina argument ka `split()` spaces ki har katar par kaatta hai aur kinaron ko chhod deta hai, isliye step 3 aur 4 ek saath ho jaate hain. `" ".join(...)` words ke beech ek space wapas rakhta hai.

## Code likho

Input padho, `tidy_line` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · m) hai aur extra space O(n) hai.

Aam galti: `replace("  ", " ")` ko ek hi baar chalana. Tab teen spaces se do bante hain, ek nahi.

**Nishaan ko space banao, split karo, aur ek space se jodo.**
