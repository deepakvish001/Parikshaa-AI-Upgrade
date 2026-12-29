## Samasya

**Desk ko naye shehar kholne do, aur fee ka niyam upar se neeche tak padhne layak banao.**

```text
Input                    Output
5                        40
fee 1 pune 200 4         opened
open 1 goa 30 6 10 600   60
fee 1 goa 300 5          0
fee 1 goa 700 5          -1
fee 1 goa 300 11
```

`pune` pehle ki tarah 40 deta hai. `goa` apne chaar number ke saath khulta hai, aur wahi niyam 60, 0 aur -1 dete hain.

## Samasya samjho

- Purane code ke dono block sirf chaar number mein alag hain.
- `-1` ke teen kaaran hain, aur teeno free delivery se pehle aate hain.
- Har desk ke apne shehar hote hain.

> **Note:** Jo check turant return kar de use guard clause kehte hain. Uske baad padhne wala us case ko bhool sakta hai.

## Hal tak pahuncho

### Example 1: ek shehar jiska base 10, har kilometre ka 2, 5 km tak, 300 se free

6 km door se 350 ka order least order paar karta hai, phir doori par rukta hai: -1. Wahi order 5 km se aage nikal jaata hai aur free hai. 5 km se 200 ka order har check paar karta hai aur 20 lagte hain.

**Kyun ye example?** Har line par ek order rukta hai, isliye checks ka kram dikh jaata hai.

### Brute force

Agle shehar ke liye teesra nested block jod do. Tab tak chalta hai jab tak koi program chalte waqt shehar na kholna chahe. Wo naam kisi `if` ko pata nahi ho sakta.

### Optimal

Desk ke andar ek map mein chaar number wala chhota `City` rakho. `fee` shehar dhoondhta hai aur seedhi checks se guzarta hai: deliver nahi hota, bahut door, free, aur ant mein hisaab. Ye shape sahi hai kyunki niyam ek hai aur number kai: niyam code mein ek baar likha hai, aur number data hain. `openCity` ek entry jodta hai aur niyam ko kabhi nahi chhoota.

```text
  DeliveryDesk                       City
  openCity(name, ...)  -- by name -> base
  fee(city, total, km)     0..*      perKm
                                     maxKm
                                     freeFrom
```

## Code likho

Ek `DeliveryDesk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a question hai aur extra space O(c) hai.

Aam galti: Free delivery ki check sabse pehle rakhna kyunki wo aasaan lagti hai. Tab bahut door ka bada order 0 pa jaata hai, aisa vaada jo koi nibha nahi sakta.

**Special case pehle vida kar do, aur normal case ko ant mein akela khada rehne do.**
