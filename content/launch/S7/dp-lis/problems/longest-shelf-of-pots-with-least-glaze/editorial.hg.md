## Samasya

**Bench ke kram me sabse lambe badhte displays me se sabse sasta dhoondo.**

```text
Input         Output
6             4 18
2 5 3 6 4 7
9 4 6 5 1 2
```

2, 3, 4, 7 aur 2, 5, 6, 7 dono me chaar matke hain. Pehle ki cost 18 aur doosre ki 20 hai, to 4 18 print karo.

## Samasya samjho

- Bench ka kram badal nahi sakta.
- Sizes strictly badhne chahiye.
- Pehle length tay hoti hai; cost sirf sabse lambon ke beech tie todti hai.

> **Note:** Cost 32 bit se badi ho sakti hai.

## Hal tak pahuncho

### Example 1: sasta chhota display aur lamba display

Sizes 1, 4, 2, 3 aur cost 1, 1, 9, 9 lo. Display 1, 4 ki cost 2 hai par do matke hain. Display 1, 2, 3 ki cost 19 hai aur teen matke hain, to wo jeetta hai.

**Kyun ye example?** Isse dikhta hai ki cost length ko kabhi nahi hara sakti.

### Brute force

Matkon ka har set try karke ginti, phir cost milaao. Har matke par ye dugna hota hai.

### Optimal

Har matke par khatam best display, pehle wale chhote sizes ka best display aur ye matka hai. "Best" matlab lamba, ya barabar lamba aur sasta. Size se index kiye Fenwick tree me pairs rakho. Prefix query chhote sizes ka best pair deti hai, phir update naya pair rakhta hai.

## Code likho

Input padho, `bestDisplay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-shelf-of-pots-with-lea-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sirf lengths rakhna, phir ittefaq se mili ek chain ki cost jodna.

**Do lakshya kram me hon to unhe ek pair banao aur pairs milaao.**
