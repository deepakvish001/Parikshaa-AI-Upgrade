## Samasya

**Circle par wo sabse chhoti walking doori batao jisme har scout ko bistar mil jaaye.**

```text
Input       Output
5           2
0 0 0 4 0
1 1 1 1 1
```

Chaaron scouts spot 4 par hain. Ek kadam me 3 bistar milte hain, do kadam me 5, to jawab 2 hai.

## Samasya samjho

- Scout circle par kisi bhi taraf chal sakta hai.
- Ek spot ke scouts alag tents me bat sakte hain.
- `-1` sirf tab hota hai jab kul bistar kam hon.

> **Note:** Bada `d` sirf tents jodta hai, isliye jawab par binary search ho sakta hai.

## Hal tak pahuncho

### Example 1: do group jo takraate hain

6 spots lo, spot 1 aur 3 par 3 scouts, aur sirf spot 6 par 6 bistar. `d = 2` par spot 1 spot 6 tak pahunchta hai, par spot 3 nahi: spot 3 wale tukde ki pahunch me koi bistar nahi. `d = 3` par dono pahunchte hain, aur 6 bistar kaafi hain.

**Kyun ye example?** Ek group khush hai isse doosre ke baare me kuch pata nahi chalta; poore tukde ginne padte hain.

### Brute force

Har `d` try karke maximum flow chalao. 50000 spots par graph me arabon edges hote hain.

### Optimal

Hall ki condition kehti hai ki sabko bistar tabhi milega jab har spot-set me scouts uske pahunch wale bistaron se zyada na hon. Set ki pahunch kuch arcs hoti hai, aur har arc alag dekhi ja sakti hai. Ek arc me saare spots lena sabse kharab hai, to sirf tukde `l..r` aur poora circle bachte hain. `n - 2d` se chhote tukde ke liye condition hai `have[r+1] - have[l] <= room[r+d+1] - room[l-d]`. `r` wali cheezein ek taraf aur `l` wali doosri taraf rakho, aur sabse chhoti `l` value queue me rakho. Har test O(n) ka hai.

## Code likho

Input padho, `shortestWalk` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:round-hill-scouts-nearest-beds-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: circle ko spot 1 par kaat kar wahan se greedy chalana.

**Line ya circle par matching akele scouts ka nahi, tukdon ka sawaal hai.**
