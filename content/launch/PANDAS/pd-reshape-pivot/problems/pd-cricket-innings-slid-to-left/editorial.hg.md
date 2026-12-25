## Samasya

**Match dar match scorebook ko innings dar innings table kaise banate hain?**

```text
Input                           Output
1                               2 2
2 2                             asha 30/20 -
runs_1 balls_1 runs_2 balls_2   dev 10/8 4/6
dev 10 8 4 6
asha - - 30 20
```

Asha ne match 1 mein batting nahi ki, isliye match 2 ka score uski innings 1 hai.

## Samasya samjho

- Column ke name mein do baatein hain: kya naapa gaya aur match number.
- Innings number sirf un matches ko ginta hai jinme player ne batting ki.

> **Note:** bina innings wala player table mein rehna chahiye, aur `0/0` asli innings hai.

## Hal tak pahuncho

### Example 1: beech ka chhoota match

Ek player ke matches 3, 8 aur 12 hain aur match 8 chhoota. Long table mein teen rows hain. Khaali wali hatane par 3 aur 12 bachte hain. Player ke hisaab se number dene par 1 aur 2, aur us number par pivot karne se match 12 column 2 mein aata hai, match 3 ke theek baad.

**Kyun ye example?** purana match number aur naya innings number alag hain, yahi asli baat hai.

### Brute force

Har player ke liye match numbers order mein dekho aur bhare scores list mein jodo, phir saari lists ek lambai tak bharo. Saaf hai, aur pandas ke steps yahi sab players ke liye ek saath karte hain.

### Optimal

`wide_to_long` `runs_7` ko column `runs` aur match `7` mein todta hai, to har player aur match ki ek row banti hai. Khaali rows hatao, player aur match ko number ki tarah sort karo, aur `groupby("player").cumcount() + 1` ko innings number banao. Runs aur balls ko text mein jodo aur innings ko columns rakh kar `pivot` karo. Aakhir mein saare sorted names se `reindex` bina row wale players wapas laata hai.

## Code likho

Input padho, `by_innings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(p m log(p m)) hai aur extra space O(p m) hai.

Aam galti: match numbers ko text ki tarah sort karna, jisse 10, 2 se pehle aata hai.

**Values ko columns ke beech khiskana ho to long banao, dobara gino aur wide banao.**
