## Samasya

**Un islands ko gino jinki s se kam se kam rides k ke barabar hain.**

```text
Input     Output
7 7 1 2   2
1 2
1 3
2 4
3 4
3 5
5 6
6 7
```

Island 2 aur 3, island 1 se 1 ride par hain. Doosri ride par naye islands 4 aur 5 hain. To jawab 2.

## Samasya samjho

- Distance matlab sabse kam rides, kisi bhi route ki lambai nahi.
- Island s ki distance 0 hai.
- Doosre network ke islands kabhi nahi gine jaate.

> **Note:** Kisi island tak lambe raaste se k rides me pahunch sakte hon aur wo phir bhi paas ho. Tab wo nahi ginta.

## Hal tak pahuncho

### Example 1: islands ki ek ring

5 islands ki ring lo, s = 1, k = 2. Island 2 aur 5 ko distance 1. Island 3 aur 4 ko distance 2. Jawab 2.

**Kyun ye example?** Ring me har island tak do raaste hain, aur chhota wala hi distance tay karta hai.

### Brute force

Saari ferries padh kar distance 1 ka group banao, phir distance 2 ka, k tak. k 60000 ke paas ho to 60000 ferries 60000 baar padhni padti hain.

### Optimal

s se distance 0 ke saath queue shuru karo. Har naya neighbour queue me aate hi distance plus 1 paata hai. Queue ek distance ke saare islands agli distance se pehle nipta deti hai. Aakhir me k wali distance gino.

## Code likho

Input padho, `islandsAtRides` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:islands-exactly-k-rides-away-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: distance k tak ke saare islands gin lena.

**Queue graph ko start ke chaaron taraf ring dar ring ghoomti hai.**
