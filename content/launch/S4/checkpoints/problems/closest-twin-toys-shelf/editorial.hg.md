## Samasya

**Same kind ke do toys ke beech sabse chhota gap aur wo kind batao.**

```text
Input         Output
6             2 4
4 7 9 4 7 4
```

Kind 4 positions 1, 4 aur 6 par hai, to uske gap 3 aur 2 hain. Kind 7 ka gap 3 hai.

## Samasya samjho

- Gap positions ka fark hai, to padosiyon ka gap 1 hai.
- Barabar gap me pehle left toy wali jodi jeet-ti hai.
- Judwa na hon to `-1 -1` print karo.

> **Note:** Sabse chhota gap sirf ek kind ki padosi copies hi de sakti hain.

## Hal tak pahuncho

### Example 1: do kinds ke beech tie

Kinds 3, 8, 3, 8 lo. Position 3 par kind 3 aakhri baar position 1 par tha: gap 2. Position 4 par kind 8 aakhri baar position 2 par tha: gap phir 2. Ye strictly chhota nahi, to jawab `2 3` rehta hai.

**Kyun ye example?** Dono jodiyon ka gap 2 hai aur tie rule pehle shuru hone wali chunta hai.

### Brute force

Toys ki har jodi compare karo. `10^5` toys me ye karib `5 · 10^9` comparisons hain.

### Optimal

Shelf par chalte hue har kind ki aakhri position rakho. Abhi wale toy ka sabse paas pichhla judwa wahi hai. Best tabhi badlo jab naya gap strictly chhota ho. Barabar gap wali jodiyan apne right sire ke kram me milti hain, jo left sire ka bhi kram hai, to pehli mili hui hi sahi hai. Phir abhi wali position save karo.

## Code likho

Input padho, `closestTwins` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:closest-twin-toys-shelf-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: kind ki pehli position rakhna, jisse paas ke judwa door dikhte hain.

**"Sabse paas barabar" wale sawaal me har value ki aakhri jagah kaafi hai.**
