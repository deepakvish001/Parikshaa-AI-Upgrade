## Samasya

**Har ring ke cards k seats ghumao, odd rings clockwise aur even rings anticlockwise.**

```text
Input     Output
2 4 1     5 1 2 3
1 2 3 4   6 7 8 4
5 6 7 8
```

2 by 4 grid me 8 seats ki ek ring hai. Ek clockwise step se rows 5 1 2 3 aur 6 7 8 4 banti hain.

## Samasya samjho

- `grid[r][c]` row `r`, seat `c` ka card hai.
- `k` seetiyon ki ginti hai, ek billion tak.
- Dono sides even hain, to har ring me kam se kam chaar seats hain.

> **Note:** Direction sirf ring ke number par nirbhar hai, uske size par nahi.

## Hal tak pahuncho

### Example 1: chhoti ring, bahut baar ghumayi

2 by 2 ring clockwise padho to 1, 2, 4, 3 hai. k = 9 par shift 9 mod 4 = 1 hai, to 3, 1, 2, 4 banta hai. Seats me wapas rakho to rows 3 1 aur 4 2 hain.

**Kyun ye example?** Isse dikhta hai ki bada k, ring length se reduce karne par, ek bahut chhote k jaisa hi hai.

### Brute force

Har seeti par har ring ko ek seat khiskao. Saikdon seats ki rings par ek billion seetiyan time limit se bahut bahar hain. Pehle k reduce karke bhi ek-ek seat ghumao to har ring par ring length jitna kharch hota hai.

### Optimal

Har ring alag sambhalo. Uski chaar sides par chalkar clockwise seats ki list banao. L uski length hai. Rings 1, 3, ... me index i wala card `(i + k) mod L` par jaata hai. Rings 2, 4, ... me `(i − k) mod L` par, jise C++ aur Java me `(L − k mod L) mod L` likhte hain. Har card ek baar padha aur ek baar likha jaata hai.

## Code likho

Input padho, `turnCards` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:card-show-rings-turn-opposite-run]]

Time complexity O(n · m) hai aur extra space O(n + m) hai.

Aam galti: C++ ya Java me negative number ka remainder lekar use index banana.

**Ring ko seedhi line banao, k mod L se shift karo, aur wapas lapet do.**
