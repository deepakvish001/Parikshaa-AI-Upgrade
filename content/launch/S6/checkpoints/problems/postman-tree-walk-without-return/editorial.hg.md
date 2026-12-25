## Samasya

**Sabse kam gali walks batao jisme postman house 1 se chalkar har chitthi wale ghar tak pahunch jaaye.**

```text
Input         Output
7 2           7
1 1 2 2 3 6
4 7
```

Ghar 2, 4, 3, 6 aur 7 tak ki galiyan zaroori hain. 4 tak jaakar waapas aane me 4, phir 3 walks me ghar 7, kul 7.

## Samasya samjho

- Har gali dono disha me 1 ginti hai.
- Walk kahin bhi khatam ho sakti hai.
- Ghar 1 ki chitthi ke liye chalna nahi padta.

> **Note:** Jis gali ke neeche koi chitthi wala ghar nahi, use chalna bekaar hai.

## Hal tak pahuncho

### Example 1: alag gehrai wali do branches

Galiyan 1-2, 2-3, 1-4 hain aur chitthiyan ghar 3 aur 4 par. Teeno galiyan zaroori hain. Pehle 4 jaakar waapas aao, phir 3 jao: 2 + 2 = 4 walks, jo 2 * 3 - 2 hai.

**Kyun ye example?** Isse dikhta hai ki sabse gehra ghar aakhri hona chahiye.

### Brute force

Position aur dekhe chitthi wale gharon ke saare states search karo. Har chitthi wale ghar se sets double hote hain.

### Optimal

Gali tab zaroori hai jab uske neeche koi chitthi wala ghar ho. Har zaroori gali neeche chalni padti hai, aur waapas bhi, sivaay jab walk uske neeche khatam ho. Walk sirf ek ghar par khatam hoti hai, to bachti galiyan house 1 se ek hi raste ki hain. Sabse lamba rasta bachao, yaani sabse gehre chitthi wale ghar tak ka. Chitthi wale ghar mark karo, n se 2 tak chalo, har mark wale ghar ka parent mark karo aur ek gali gino. Jawab ginti ka double minus sabse badi depth hai.

## Code likho

Input padho, `shortestWalk` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:postman-tree-walk-without-retu-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: ghar 1 par waapas aana maan kar galiyon ka double de dena.

**Jis walk ko lautna nahi padta wo theek ek rasta bachati hai: sabse lamba lo.**
