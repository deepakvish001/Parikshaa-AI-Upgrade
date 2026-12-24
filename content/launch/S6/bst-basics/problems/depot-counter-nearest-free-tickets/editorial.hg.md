## Samasya

**Har x ke liye usse bada na ho aisa sabse paas ticket aur usse chhota na ho aisa sabse paas ticket do.**

```text
Input     Output
5         20 30
40 2 3    60 60
20 4 5    -1 10
60 0 0
10 0 0
30 0 0
3
25 60 5
```

25 ke liye raasta 40, 20, 30 hai: 40 pehla upar wala, 20 neeche wala, aur 30 behtar upar wala.

## Samasya samjho

- Barabar ticket dono taraf ka jawab hai.
- Jis taraf ticket nahi wahan `-1`.
- Tickets kabhi hatte nahi.

> **Note:** Neeche ka har kadam numbers ko x ke paas laata hai, isliye naya note hamesha behtar hota hai.

## Hal tak pahuncho

### Example 1: do levels ke beech ka number

10 ke neeche 5 aur 15 hain, aur 12 maanga. 10 chhota hai, low 10, right jao. 15 bada hai, high 15, left jao. Wahan node nahi. Jawab `10 15`.

**Kyun ye example?** Dono jawab alag levels se aate hain.

### Brute force

Har passenger ke liye saare tickets padho aur best chhota aur bada rakho. Ye n guna q kaam hai.

### Optimal

Upar se dono jawab -1 ke saath shuru karo. Ticket x ke barabar ho to x do baar do. Chhota ho to wo neeche wala jawab banta hai aur behtar sirf right me ho sakta hai. Bada ho to upar wala jawab banta hai aur left jao.

## Code likho

Input padho, `nearTickets` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:depot-counter-nearest-free-tic-run]]

Time complexity O(q · h), h is the height of the tree hai aur extra space O(1) beyond the tree hai.

Aam galti: barabar wala case bhoolna, ya aakhri ki jagah pehla candidate rakhna.

**Aakhri right mod floor deta hai, aakhri left mod ceil.**
