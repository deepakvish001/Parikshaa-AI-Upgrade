## Samasya

**Har stop ke liye uski branch ka k-wa sabse bada rider count nikaalo.**

```text
Input       Output
5 2         9 9 -1 -1 -1
4 9 7 9 1
1 1 2 2
```

Poore tree me 9, 9, 7, 4, 1 hain. Doosri value 9 hai, aur dono barabar 9 alag gine jaate hain.

## Samasya samjho

- Branch me stop khud aur uske neeche ke saare stops hain.
- Barabar values alag jagah leti hain.
- `k` zyada se zyada 10 hai, to har stop par ek chhoti list kaafi hai.

> **Note:** Sawaal sirf ek position maangta hai, par merge ke liye saari k values chahiye.

## Hal tak pahuncho

### Example 1: ek chhota fork

Riders 2, 6, 5 lo jahan stops 2 aur 3 stop 1 se latke hain, aur k = 2. Stop 2 6 rakhta hai, stop 3 5. Stop 1 2, 6 aur 5 ko merge karke 6 aur 5 rakhta hai, to uska jawab 5 hai aur baaki -1.

**Kyun ye example?** Parent ka jawab do alag children se banta hai.

### Brute force

Branch ki har value jama karke sort karo. Stops ki lambi line me branches n, n-1, n-2 lambi hoti hain, jo billions steps hain.

### Optimal

Jo value child branch ki k sabse badi me nahi, wo parent branch ki k sabse badi me bhi nahi ho sakti. To har stop par k sorted values rakho. Stop n se 1 tak chalo: jawab padho, phir list parent me merge karke k tak kaato.

## Code likho

Input padho, `kthCrowded` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bus-routes-kth-crowded-stop-run]]

Time complexity O(n · k log k) hai aur extra space O(n · k) hai.

Aam galti: lists ke liye set lagana, jo barabar rider counts gira deta hai.

**Jab sirf top kuch matter karte hain, to upar sirf top kuch bhejo.**
