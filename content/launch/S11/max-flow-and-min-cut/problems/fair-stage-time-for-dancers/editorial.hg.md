## Samasya

**Us plan me har dancer ka share nikalo jo sabse chhote shares ko jitna ho sake bada banata hai.**

```text
Input   Output
3 2     4 1
4 12    6 1
10      6 1
01
01
```

Dancer 1 4 minute par atka hai. Doosre slot ke 12 minute aadhe dancer 2 aur aadhe dancer 3 ko jaate hain.

## Samasya samjho

- Plan dancers se slots tak ek flow hai, par shares pehle se pata nahi.
- Dancers ka koi set milkar un slots ke minute se zyada nahi le sakta jinme wo aa sakte hain.
- Shares fractions ho sakte hain, isliye capacities ko dancers ki ginti se scale karte hain.

> **Note:** Sabse chhote share ko ek baar badhana kaafi nahi: uske upar wale dancers ko bhi aapas me fair banana padta hai.

## Hal tak pahuncho

### Example 1: teen levels

Slots me 2, 10 aur 30 minute hain. Dancer A pehla le sakta hai, B pehle do, C teeno. Milkar 42 minute hain, average 14, par A ko sirf 2 mil sakte hain. A ke slot 1 ke saath jaane par B ko 10 aur C ko 30 milte hain.

**Kyun ye example?** Har step un dancers ko hatata hai jinki madad nahi ho sakti, aur agla average bada hota hai.

### Brute force

Sabse kam minute per dancer ke liye dancers ka har set aazmao. Sahi hai, par 2^50 sets namumkin hain.

### Optimal

Maano group me `n` dancers aur `T` kaam ke minute hain. Har dancer ke source arc ko `T` do, dancer se slot koi limit nahi, aur slot se sink uske minute ka `n` guna. Flow `n·T` ho to sabko `T / n` milta hai. Warna cut ke source side wale dancers ke paas average me `T / n` se kam hai. Fair plan me unke slots sirf unke hain, to unhe un slots ke saath solve karo, aur baaki dancers ko baaki slots ke saath. Har split do chhote group banata hai, to lagbhag `2k` se zyada flows nahi chalte.

## Code likho

Input padho, `fairShares` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fair-stage-time-for-dancers-run]]

Time complexity O(k · max flow) hai aur extra space O((k + m)²) hai.

Aam galti: sabse garib group dhoondh kar baaki sabko ek hi average de dena. Unke andar bhi apne levels ho sakte hain.

**Jab target poora na ho, min cut batata hai ki kaun nahi kar sakta: wahin se baanto aur dohrao.**
