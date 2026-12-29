## Samasya

**Batao ki is hospital mein is minute flag on hai ya nahi, aur agla badlaav kab hai.**

```text
Input
2
{"flag": {"force": {}, "only": null, "from": "2026-04-01", "own_from": {}, "until": null}, "hospital": {"name": "Accra", "offset": 0}, "now": "2026-03-31 23:59"}
{"flag": {"force": {"Accra": true}, "only": null, "from": "2026-04-01", "own_from": {}, "until": null}, "hospital": {"name": "Accra", "offset": 0}, "now": "2026-03-31 23:59"}

Output
{"next": "2026-04-01 00:00", "on": false}
{"next": null, "on": true}
```

Pehle din se ek minute pehle flag off hai, aur badlaav 00:00 par bataya jaata hai. Jahan force hai, wahan koi badlaav nahi aane wala.

## Samasya samjho

- `until` wo din hai jis par flag abhi bhi on hai.
- `own_from` ek hospital ke liye `from` ki jagah leta hai, `null` ho tab bhi.
- `next` se helpdesk "aaj shaam saadhe chhe UTC" keh sakta hai, "jaldi" nahi.

> **Note:** Jo offset summer time ke saath badalta hai, uske liye number ki jagah asli zone ka naam chahiye.

## Hal tak pahuncho

### Example 1: Muscat mein ek din, 3 May, ka flag

Offset 240 hai. Din 2 May ko 20:00 UTC par shuru hota hai aur 3 May ko 20:00 UTC par khatam. 2 tareekh ko 19:59 par flag off hai aur `next` 20:00 hai. 20:00 par wo on hai, aur `next` 3 tareekh ka 20:00 hai.

**Kyun ye example?** Ek din ki do aadhi raatein hoti hain, aur UTC ke liye dono pichhli shaam mein padti hain.

### Brute force

`now` ke liye hospital ki tareekh lo aur tareekhon ko text ki tarah milao, phir ek aadhi raat se agli tak chalo jab tak jawab na badle. Sahi hai, par har din ka ek kadam lagta hai.

### Optimal

Pehle jaldi wale jawab do: forced, iske liye nahi, tay nahi. Phir UTC mein do moments banao, shuruaat aur aakhri din ke baad ki aadhi raat. Ant shuruaat ke baad na ho to flag kabhi on nahi. Warna `now` ko dono se milao.

## Code likho

Input padho, `flag_state` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per case hai aur extra space O(1) hai.

Aam galti: `until` ko uski apni aadhi raat ka moment maan lena. Phir hospital apna aakhri din kho deta hai, aur kisi ko pata nahi chalta jab tak koi bill wapas na aaye.

**Din waisa store karo jaisa customer bolta hai, aur compare moments ko karo.**
