## Samasya

**S se T tak jao, pehle sabse kam forced doors, phir sabse kam moves.**

```text
Input   Output
2 3     0 4
SDT
...
```

Seedha raasta `S D T` ek door leta hai. Neeche wala raasta koi door nahi aur chaar moves leta hai, to lamba hokar bhi jeetta hai.

## Samasya samjho

- Pehle doors, phir moves.
- Deewar me ja hi nahi sakte.
- `T` kat gaya ho to `-1` print karo.

> **Note:** Simple queue search kaafi nahi, kyunki door wala step normal step se bahut mehnga hai.

## Hal tak pahuncho

### Example 1: ek door jo kai moves bachata hai

`S D T` aur neeche 3 lambi khaali row me door wala raasta `(1,2)` hai aur khaali wala `(0,4)`. Pehle number dekho: 0, 1 se chhota hai, to `(0,4)` jeetta hai.

**Kyun ye example?** Chhota raasta haarta hai, aur plain search yahi galti karti hai.

### Brute force

Har cell ka best pair rakho aur jab tak kuch badle, sab cells sudhaaro. Ghumaavdaar floor me sweeps path jitne lagte hain, to bade grids par time out.

### Optimal

Pair ko `doors * 1000000 + moves` likho. Moves 1000000 se kam hain, to number compare karna pair compare karna hai. Dijkstra chalao: sabse sasta waiting cell uthao, chaar padosi dekho, 1 jodo, aur door ho to 1000000 aur. `T` pehli baar uthte hi wo cost final hai.

## Code likho

Input padho, `stretcherRoute` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stretcher-past-locked-doors-run]]

Time complexity O(r·c log(r·c)) hai aur extra space O(r·c) hai.

Aam galti: pehle moves se search karke us raaste ke doors ginna. Dono order alag jawab dete hain.

**Do-level wala goal ek number ban jaata hai jab neeche wala hissa upar me kabhi na ghuse.**
