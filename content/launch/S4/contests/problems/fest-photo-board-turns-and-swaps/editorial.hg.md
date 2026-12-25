## Samasya

**Swaps aur clockwise turns lagao aur board print karo.**

```text
Input   Output
2 3 4   fc
abc     eb
def     da
R 1 2
T
C 1 2
R 1 3
```

Row swap, turn, column swap, row swap: board `abc`/`def` se `def`/`abc` banta hai, phir `ad`/`be`/`cf`, phir `da`/`eb`/`fc`, phir `fc`/`eb`/`da`.

## Samasya samjho

- Swap ke numbers board ke abhi ke roop ke hisaab se hain, pichhle saare turns ke baad.
- Turn rows aur columns ki ginti aapas me badal deta hai.
- Koi change letter banata ya mitata nahi.

> **Note:** Ek change ka kaam board ke size par depend nahi karna chahiye.

## Hal tak pahuncho

### Example 1: ek turn aur ek swap

Rows `pq`, `rs`, `tu` lo. Clockwise turn ke baad rows `trp` aur `usq` hain. Columns 1 aur 3 swap karne par `prt` aur `qsu`. Letters hilaye bina: column list purani row list `[0, 1, 2]` hai jo ulti padhi jaati hai, to column 1 aur 3 uski entry 3 aur 1 hain.

**Kyun ye example?** Isse dikhta hai ki position number ko list ki jagah me badalte waqt "ulta" flag kyon zaroori hai.

### Brute force

Har change asli grid par karo. Turn 100000 cells ka naya grid banata hai, to 50000 changes kareeb 5·10^9 steps hain.

### Optimal

`rows` aur `cols` rakho, yaani har position par kaunsi stored line dikhti hai, dono ka ek "ulta" flag, aur `swapped`. Turn me nayi row list purani column list hai, aur nayi column list purani row list hai jiska flag palat gaya; `swapped` bhi palatta hai. Swap me `x` aur `y` ko list ki jagah me badlo (list ulti ho to doosre sire se) aur do entries badlo. Aakhir me har cell ek baar padho; `swapped` ho to `board[col][row]` lo.

## Code likho

Input padho, `finalBoard` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fest-photo-board-turns-and-swa-run]]

Time complexity O(q + R · C) hai aur extra space O(R · C) hai.

Aam galti: har turn par poori list reverse karna. Ek row aur 100000 columns wale board par ye letters hilane jitna hi slow hai.

**Data mat hilao; likh lo ki use kaise padhna hai.**
