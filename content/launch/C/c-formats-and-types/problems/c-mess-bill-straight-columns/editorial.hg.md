## Samasya

**Room, naam aur amount ko aise kaise print karein ki mess bill ka har column seedha rahe?**

```text
Input                Output
2                    |1204|Gurpreet  |   -350|
1204 Gurpreet -350   |3071|Meenakshi |     -5|
3071 Meenakshi -5
```

Room 1204 mein pehle se 4 digits hain, isliye kuch nahi judta. `Gurpreet` mein 8 letters hain aur uske baad 2 spaces aate hain. `-350` mein 4 characters hain aur usse pehle 3 spaces aate hain.

## Samasya samjho

- Har row alag print hoti hai, isliye widths fixed numbers honi chahiye, ab tak ki sabse lambi value nahi.
- Sign amount ke 7 characters mein se ek ginta hai.

> **Note:** width column ka sabse chhota size hai; lambi value kabhi nahi katti.

## Hal tak pahuncho

### Example 1: chhota room aur positive amount

Room 9, naam `Tara`, amount 40 lo. Room ko 4 jagah chahiye, to pehle teen zeros aate hain: `0009`. Naam ko 10 jagah chahiye aur letters 4 hain, to chhe spaces baad mein aate hain. Amount `+40` banta hai, yaani 3 characters, to usse pehle chaar spaces aate hain. Line hai `|0009|Tara      |    +40|`.

**Kyun ye example?** teeno tarah ki bharai ek hi line mein ho jaati hai.

### Brute force

Tum loop se har number ke digits gin kar zeros aur spaces ek ek karke print kar sakte ho. Chalta hai, par code lamba hota hai, aur negative numbers aur zero ko alag se sambhalna padta hai.

### Optimal

`printf` padding khud kar sakta hai. `%` aur letter ke beech pehle flags aate hain, phir width. `%04d` 4 characters tak zeros bharta hai. `%-10s` pehle text rakhta hai aur spaces baad mein. `%+7d` positive number par bhi sign likhta hai aur phir 7 tak left mein spaces bharta hai. Teeno formats ko bars ke beech ek `printf` mein rakho aur ant mein `\n` lagao.

## Code likho

Input padho, `print_row` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: `%6d` se pehle `+` ko saadhe text ki tarah khud likhna. Tab plus column ke shuru mein reh jaata hai aur digits right mein chale jaate hain.

**Pehle flags, phir width, phir letter.**
