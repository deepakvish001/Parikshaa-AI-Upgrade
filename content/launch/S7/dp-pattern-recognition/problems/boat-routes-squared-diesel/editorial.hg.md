## Samasya

**Point 1 se point n tak har route ki lambai ka square jodo.**

```text
Input   Output
4 5     34
1 2 1
1 3 2
2 4 3
3 4 1
2 3 1
```

Teen routes hain, lambai 4, 3 aur 3, to total 34 hai.

## Samasya samjho

- Channels sirf chhote number se bade number ki taraf jaate hain, to koi loop nahi.
- Same points ke beech do channels do routes banate hain.
- Jawab modulo `1000000007` me hai.

> **Note:** Routes ki ginti har point par double ho sakti hai, to list banana bekaar hai.

## Hal tak pahuncho

### Example 1: pehle do choice, phir ek

1 se 2 tak 1 km aur 2 km ke do channels, aur 2 se 3 tak 3 km ka ek. Point 2 par 2 routes, lambai jod 3 aur square jod 5 hai. Aakhri channel ke baad square jod 5 + 2·3·3 + 9·2 = 41 hai, jo 16 + 25 hai.

**Kyun ye example?** 16 + 25 se milaan dikhata hai ki formula har route ko rakhta hai.

### Brute force

Har route chalo aur lambai ka square karo. 20000 points me 2^19999 routes ho sakte hain.

### Optimal

`w` lambai ke channel par aage badhne wala route `L` se `L + w` ho jaata hai. Uska square `L² + 2wL + w²` banta hai. `c` routes par jodkar ye `q + 2ws + w²c` hai. Isliye har point teen numbers rakhta hai. Points ko 1 se upar dekho, to har aane wala channel pehle aa chuka hota hai.

## Code likho

Input padho, `dieselSum` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:boat-routes-squared-diesel-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: saare routes ki kul lambai ka square lena, ya beech wala term bhool jaana.

**Bahut se paths par square ka jod chahiye to ginti, jod aur squares ka jod saath le chalo.**
