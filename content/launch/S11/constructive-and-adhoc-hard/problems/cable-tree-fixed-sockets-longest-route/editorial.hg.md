## Samasya

**Aisa tree banao jisme lighthouse `i` par theek `d_i` cables hon aur sabse lamba raasta theek `D` cables ka ho.**

```text
Input           Output
7 4             YES
1 3 1 2 1 3 1   6 2
                2 4
                6 1
                6 3
                4 5
                2 7
```

Degrees ka jod 12 hai, yaani `2·7 − 2`. Sirf lighthouses 2, 4 aur 6 par ek se zyada socket hain, to 4 cables ka raasta teeno se guzrega.

## Samasya samjho

- Tree me `n − 1` cables hote hain, to sockets ka jod `2n − 2` hona chahiye.
- Raaste ke andar sirf do ya zyada socket wale lighthouses aa sakte hain.
- Isliye `D` zyada se zyada unki ginti plus one ho sakta hai.

> **Note:** Sabse chhoti mumkin value aur us badi value ke beech har `D` chalta hai, par chhoti values ko dhyan wali shape chahiye.

## Hal tak pahuncho

### Example 1: do hubs aur chhoti baahein

Degrees 3, 3, 2, 1, 1, 1, 1 aur `D = 3` lo. Raasta do inner lighthouses, yaani dono hubs, leta hai. Teesra inner, do socket wala, kisi hub ke neeche latkega, par 3 cables wale raaste par hub ke paas uske liye gehraai bachi nahi. `D = 4` par teeno inner lighthouses raaste par aa jaate hain, to ban jaata hai.

**Kyun ye example?** Wahi degrees `D` ek badhne par namumkin se mumkin ho jaati hain.

### Brute force

In degrees wale har tree ko uske code word se banao aur sabse lamba raasta naapo. Trees ki ginti factorial ki tarah badhti hai.

### Optimal

`D` cables ka raasta fix karo; uske dono sire leaves hain. Position `p` ke neeche latka lighthouse zyada se zyada `min(p, D − p)` gehra ja sakta hai, warna lamba raasta ban jaayega. To beech me sabse zyada jagah hai. Raaste ko `D − 1` sabse badi degrees do, sabse badi beech me. Phir baaki inner lighthouses bade se chhote lo aur har ek ko sabse zyada bachi gehraai wale khaali socket par jodo; uske apne sockets ki gehraai ek kam hai. Sirf bina gehraai wale sockets bachein to `NO`. Badi degrees upar rakhne se bahut se upar wale sockets milte hain, to koi doosra order zyada fit nahi kar sakta. Bache sockets leaves bhar deti hain.

## Code likho

Input padho, `cableTree` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cable-tree-fixed-sockets-longe-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: kisi bhi inner lighthouses se raasta banana aur ummeed karna ki baaki fit ho jaayega.

**Branching wahan rakho jahan branching ke liye sabse zyada jagah hai.**
