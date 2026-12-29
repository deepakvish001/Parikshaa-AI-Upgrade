## Samasya

**Ek bikhre hue cell ko yes, no, ya "dukaan se poocho" mein badlo.**

```text
Input                                           Output
2                                               {"wants": [true, false, true, true, false]}
{"cells": ["yes", "No", " HAAN ", 1, "nahi"]}   {"wants": [true, true, false, false]}
{"cells": ["Y", true, "n", "nahin"]}
```

Pehli sheet ke paanch cells bade letters aur bahari spaces hatane par yes, no, yes, yes aur no kehte hain.

## Samasya samjho

- Cell text ho sakta hai, number, asli `true` ya `false`, ya `null`.
- `0` aur `false` saaf jawab hain. Khaali cell koi jawab nahi hai.

> **Note:** Spellings ki list ek hi jagah rakho. Barahvi dukaan ek nayi spelling lekar aayegi.

## Hal tak pahuncho

### Example 1: ek dukaan jo `0`, `H` aur kuch bhi nahi likhti hai

Number `0` text `0` banta hai, jo no hai. `H` ka `h` banta hai, jo kisi list mein nahi, isliye poocha jaayega. Khaali cell khaali text banta hai, uske liye bhi poocha jaayega.

**Kyun ye example?** Isme wo do cells hain jinhe Python `if` mein ek jaisa maanta hai, jabki yahan unka matlab alag hai.

### Brute force

Har tarah ke cell ke liye alag branch likho: true aur false, numbers, text. Jawab sahi hai, par har nayi spelling ko apni branch dhoondni padegi.

### Optimal

`str`, `strip` aur `lower` se sabko ek roop mein lao. Asli `True` ka `true` banta hai, `1` ka `1`, aur `None` ka `none`, jo kisi set mein nahi hai. Phir do sets ek-ek nazar mein jawab dete hain.

## Code likho

Input padho, `wants_delivery` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per sheet hai aur extra space O(1) hai.

Aam galti: `if not cell: return None` likhna. Python mein number `0` falsy hai, isliye ek dukaan ke saare saaf no kho jaate hain.

**Customer ke flag ki teen values hoti hain, aur teesri value unse ek sawaal hai.**
