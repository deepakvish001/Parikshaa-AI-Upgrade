## Samasya

**T tak ka wo sabse pehla second batao jisme sabse zyada drummers bajate hain.**

```text
Input   Output
3 8     6 3
3 2 3
```

Periods 3, 3 aur 2 teeno 6 ko divide karte hain, to second 6 par teen hits hain aur 8 tak kisi aur second par do se zyada nahi.

## Samasya samjho

- Drummer `i` second `s` par tabhi bajata hai jab `p[i]`, `s` ko divide kare.
- Same period wale har drummer alag gine jaate hain.
- `T` se bada period recording me kabhi nahi aata.

> **Note:** Same period wale drummers ek jaisa karte hain, to sirf har period ki ginti matter karti hai.

## Hal tak pahuncho

### Example 1: do periods

Periods 2 aur 4, T = 8. Period 2 seconds 2, 4, 6 aur 8 me 1 jodta hai. Period 4 seconds 4 aur 8 me 1 jodta hai. Seconds 4 aur 8 ki loudness 2 hai, aur pehla 4 hai.

**Kyun ye example?** Isme multiples par jodna aur do seconds ki barabari dono dikhte hain.

### Brute force

Har second ke liye har drummer check karo. Ye 100000 · 200000 = 20 billion tak checks hai.

### Optimal

`have[q]` banao, period `q` wale drummers ki ginti, `q` `T` tak. Jis `q` ka `have[q] > 0` hai, use, yaani `have[q]` ko, seconds `q`, `2q` aur aage me jodo. Period `q` ke `T / q` steps hain, aur `T / q` ka sum karib `T log T` hai. Phir sabse pehli sabse badi value lo.

## Code likho

Input padho, `loudestSecond` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:drum-circle-loudest-second-run]]

Time complexity O(n + T log T) hai aur extra space O(T) hai.

Aam galti: har drummer ke liye alag se multiples par chalna. 100000 drummers ka period 1 ho to ye brute force jitna slow hai.

**Pehle barabar values ko group karo, phir multiples par chalo.**
