## Samasya

**Do ya zyada padosi khambon ke har group me width guna doosri sabse chhoti height ka sabse bada maan nikaalo.**

```text
Input       Output
5           20
5 1 6 7 2
```

Khambe 1 se 4 ki heights 5, 1, 6, 7 hain. Doosri sabse chhoti 5 hai, aur 4 × 5 = 20.

## Samasya samjho

- Extension sabse chhote khambe ko height se hata deta hai, isliye doosra sabse chhota tay karta hai.
- Banner kam se kam do khambon par hota hai.
- Area 10^14 tak ja sakta hai, to 64-bit integer lo.

> **Note:** Barabar heights ko index se order karte hain, to har khamba alag ho jata hai.

## Hal tak pahuncho

### Example 1: oonche khambon ke beech ek gaddha

Heights 6, 2, 9, 9, 3 lo. Maano pehla khamba, height 6 wala, doosra sabse chhota hai. Uske daayin taraf height 2 wala khamba order me usse pehle aata hai, to extension se banner use paar kar sakta hai. Height 3 wala bhi usse pehle aata hai, to banner wahan rukta hai. Banner 4 khambe cover karta hai aur area 4 × 6 = 24 hai.

**Kyun ye example?** Isse dikhta hai ki ek chhota khamba banner ko nahi rokta, par doosra rok deta hai.

### Brute force

Har segment try karo aur uski do sabse chhoti heights rakho. 100000 khambon par ye karib 5 billion segments hain.

### Optimal

Har khambe j ke liye socho ki wo doosra sabse chhota hai. Banner me (height, index) order me j se pehle wala sirf ek khamba ho sakta hai. Isliye ek taraf wo pehle aise khambe tak jata hai aur doosri taraf doosre tak. Khambon ko sort karo aur order me aakhri se linked list se hatao. Us waqt list me sirf j aur usse pehle wale khambe hain, to prev aur next hi sabse paas wale aise khambe hain.

## Code likho

Input padho, `bestBanner` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:election-banner-one-short-pole-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: ek chhota khamba baayin aur ek daayin taraf paar kar lena. Uske liye do extension chahiye.

**Doosre minimum ke liye list me do padosi door dekho.**
