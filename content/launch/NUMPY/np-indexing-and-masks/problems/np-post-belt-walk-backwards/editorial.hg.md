## Samasya

**Aisa view kaise lein jo position r se k ke jumps mein peeche chale aur position l par ruk jaaye?**

```text
Input                     Output
1                         3 16 14 12
8 2 7 2                   10 11 1012 13 1014 15 1016 17
10 11 12 13 14 15 16 17
```

Walk position 7 se shuru hoti hai, 5 par jaati hai aur phir 3 par. Agla jump position 1 par girta, jo l = 2 se neeche hai, isliye pick 16, 14 aur 12 hai aur sirf inhi par stamp lagta hai.

## Samasya samjho

- Position `r` hamesha sabse pehle chuni jaati hai.
- Position `l` tabhi chuni jaati hai jab `r - l`, `k` ka multiple ho.

> **Note:** jumps daaye sire se gine jaate hain, baaye se nahi.

## Hal tak pahuncho

### Example 1: pehli position tak pahunchna

Belt 4, 5, 6, 7, 8 lo, l = 1, r = 5 aur k = 2. 1 se 5 ka hissa poora belt hai. -2 ke step se positions 5, 3 aur 1 aati hain, to codes 8, 6 aur 4 hain. Yahan l - 2 wala stop -1 ban jaata aur kuch nahi deta.

**Kyun ye example?** isse wo case dikhta hai jahan seedha stop toot jaata hai.

### Brute force

Loop r se shuru hota hai aur position kam se kam l rehne tak k ghatata hai. Ye sahi aur padhne mein aasaan hai, par ek baar mein ek position dekhta hai aur numbers ki list deta hai, belt ka window nahi.

### Optimal

Ek slice `belt[r - 1:l - 2:-k]` tab chalta hai jab l kam se kam 2 ho, par l = 1 par stop -1 ban jaata hai, jise NumPy aakhri index padhta hai. Do baar slice karne se ye special case hat jaata hai: `belt[l - 1:r]` dono sire tay karta hai, aur `[::-k]` us hisse ko uske aakhri element se chalta hai. View ka slice bhi belt ka hi view hota hai.

## Code likho

Input padho, `walk_back` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: stop ko `l - 2` likhna aur sirf 1 se bade `l` par test karna.

**Pehle range tay karo aur baad mein ulta karo, to negative stop kabhi aata hi nahi.**
