## Samasya

**Itni kam boondein daalo ki poori strip padosi cells par sips se khaali ho jaye.**

```text
Input       Output
5           5
2 5 1 4 1
```

Jodiyon ko 2, 3, 0 aur 4 sips chahiye. Isme 18 boondein lagti hain aur 13 maujood hain, to 5 daali jaati hain.

## Samasya samjho

- Har sip ek padosi jodi ka hota hai aur kul 2 boondein leta hai.
- Boondein daalne ke baad har cell me theek utni honi chahiye jitne sips me wo hissa leta hai.
- Jawab 32 bits se bahut bada ho sakta hai.

> **Note:** Boond kahan daali, isse farak nahi padta: sirf total matter karta hai.

## Hal tak pahuncho

### Example 1: aakhir me ek bada cell

1, 0, 3 lo. Pehli jodi ko 1 sip chahiye. Beech wale cell ko aur kuch nahi chahiye, to doosri jodi ko 0 milta hai. Aakhri cell ko usi jodi se 3 chahiye, to wo 3 ho jaati hai. Kul 4 sips 8 boondein lete hain, aur 4 pehle se thi, to 4 daalni padti hain.

**Kyun ye example?** Isse dikhta hai ki aakhri cell ka ek hi padosi hai aur wo aakhri jodi ko badha sakta hai.

### Brute force

Har jodi ke sips ki har ginti DP se try karo. 10^9 tak ki values par ye namumkin hai, par chhote cases jaanchne ke kaam aata hai.

### Optimal

Har jodi ke sips `x[i]` tay karo. Cell `i` ko `x[i-1] + x[i] ≥ a[i]` chahiye, phir hum use theek us jod tak bhar dete hain. Daali gayi boondein `2 · sum(x) − sum(a)` hain, to `x` ka jod sabse chhota chahiye. Left se right chalte hue jodi `i` ko kam se kam `a[i] − x[i−1]` dena hai. Utna hi dena sabse accha hai, kyunki koi bhi extra sip daayin jodi ko de do to agle cell ki utni ya zyada madad hoti hai. Aakhri cell zaroorat ho tabhi `x[n−1]` badhata hai.

## Code likho

Input padho, `dropsToAdd` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:comb-strip-emptied-two-at-a-ti-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: cells ko baari-baari ghata-jod kar absolute value lena. Koi jodi negative sips nahi de sakti.

**Ye gino ki har jodi kitni baar use hoti hai, ye nahi ki har boond kahan jaati hai.**
