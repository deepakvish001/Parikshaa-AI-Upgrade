## Samasya

**`fgets` se padhi line ko new line ke bina capital letters mein kaise badlein?**

```text
Input     Output
1         [NAMASTE]
namaste
```

Array mein `namaste`, phir `'\n'`, phir `'\0'` hai. Saat letters capital bante hain aur `'\n'` doosra end mark ban jaata hai, isliye printing `E` ke baad ruk jaati hai.

## Samasya samjho

- `fgets` spaces bhi padhta hai, jabki `scanf` with `%s` pehle space par ruk jaata hai.
- String apni jagah par badli jaati hai; kuch return nahi hota.
- Aakhri character hataane ka matlab bas end mark ko ek jagah baayein laana hai.

> **Note:** check karo ki aakhri character sach mein `'\n'` hai; file ki bilkul aakhri line mein wo nahi bhi ho sakta.

## Hal tak pahuncho

### Example 1: sign wali chhoti line

Bytes lo `o`, `k`, space, `7`, `'\n'`, `'\0'`. Walk `o` ko `O` aur `k` ko `K` banati hai. Space aur `7` ka koi capital roop nahi, isliye `toupper` unhe waisa hi lautata hai. `'\n'` par function `'\0'` likhta hai. String ab `OK 7` hai.

**Kyun ye example?** isme har us tarah ka ek character hai jo function ko milta hai.

### Brute force

Line ko doosre array mein copy karo, new line chhod kar aur letters capital karte hue, phir pehle par wapas copy karo. Chalta hai, par do walk aur extra array ki zaroorat nahi.

### Optimal

Characters ko ek ke baad ek dekho. Character `'\n'` ho to wahan `'\0'` likho aur ruk jao. Warna uska `toupper` usi jagah wapas rakho, call ke liye `unsigned char` cast karke. `toupper` sirf small letters badalta hai, isliye spaces, digits aur signs bina kisi extra `if` ke safe hain. Har character ek hi baar dekha jaata hai.

## Code likho

Input padho, `shout` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(length) hai aur extra space O(1) hai.

Aam galti: `a` se upar ki har cheez se 32 ghatana, jisse `{`, `|`, `}` aur `~` kharab ho jaate hain.

**`fgets` ke baad sabse pehle new line sambhalo.**
