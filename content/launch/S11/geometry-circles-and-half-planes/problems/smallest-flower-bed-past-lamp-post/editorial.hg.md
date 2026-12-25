## Samasya

**Lamp post se jaane wali seedhi deewar kam se kam kitna area alag kar sakti hai, ye batao.**

```text
Input   Output
4 0 0   8.000000000
-2 -2
2 -2
2 2
-2 2
```

Post square ka centre hai, isliye deewar ghumane par dono area kabhi nahi badalte: dono 8 hain.

## Samasya samjho

- Deewar polygon ki poori chord hai jisme post aata hai.
- Har direction allowed hai, to deewarein anant hain.
- Post strictly andar hai, to dono hisson ka area hamesha positive hai.

> **Note:** Deewar ko uski direction se pehchano. Aadha chakkar ghumane par wahi deewar milti hai, bas dono taraf adal-badal ho jaati hain.

## Hal tak pahuncho

### Example 1: triangle ke bhaar-kendra par post

(0,0), (6,0), (0,6) wala triangle lo, post (2,2) par. Area 18 hai. Corner se post hote hue deewar use aadha karti hai, to har hissa 9 hai. (0,4) se (4,0) wali tirchi deewar lambe side ke parallel hai aur post uske beech me hai. Wo area 8 ka chhota triangle kaat-ti hai.

**Kyun ye example?** Yahan best deewar kisi corner se nahi jaati. Post theek uske beech me hai.

### Brute force

Har do corners ke beech bahut directions try karo aur har baar poora polygon kaato. Ye kam se kam n guna n kaam hai, 40000 corners ke liye bekaar.

### Optimal

Deewar ko bahut chhote angle se ghumao. Arms ki lambai r aur s ho, to ek taraf har radian par s²/2 judta aur r²/2 ghat-ta hai. Isliye area tabhi sabse chhota ho sakta hai jab deewar ka sira corner par ho, ya r aur s barabar hon. Har sire wale edge par ek pointer rakho aur tab tak ghumao jab tak pehla sira naye corner par na pahunche. Fixed edge pair ke liye r = s ka matlab hai end point ek edge line par ho aur uski mirror image doosri par: do linear equations. Triangles ke prefix sums se har area turant milta hai.

## Code likho

Input padho, `smallestBed` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:smallest-flower-bed-past-lamp-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf corners se jaane wali deewarein try karna. Upar wale triangle me bina corner wali deewar chahiye.

**Point se ghoomti line tab behtar hona band karti hai jab point uski chord ke beech me ho.**
