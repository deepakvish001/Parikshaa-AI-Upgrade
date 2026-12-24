## Samasya

**Substations ko dark, broken aur priced me baanto, aur priced costs jodo.**

```text
Input    Output
7 6      1 4 2 6
1 2 3
2 3 -4
3 2 2
3 4 7
4 5 1
1 6 6
```

2, 3, 2 ghoomne par har baar cost 2 kam hoti hai. Isliye 2 aur 3 ka koi sabse sasta route nahi, aur unke aage wale 4 aur 5 ka bhi nahi.

## Samasya samjho

- Dark matlab plant se pahunch nahi.
- Broken matlab cost bina rukawat neeche ja sakti hai.
- Jod me sirf priced substations aate hain.

> **Note:** Jis paying loop tak plant pahunchta hi nahi, wo nuksaan nahi karta, isliye passes sirf plant se shuru hone chahiye.

## Hal tak pahuncho

### Example 1: poonchh wala loop

4 substations lo: 1 se 2 ki cost 5, 2 se 2 ki -1, 2 se 3 ki 4, aur 4 me koi line nahi. 2 wala loop baar baar use ho sakta hai, to 2 aur 3 broken hain. Substation 4 dark hai aur plant priced.

**Kyun ye example?** Isme teeno group hain, aur ek broken substation aisa hai jo khud loop par nahi.

### Brute force

Saari jodiyan nikaalo, jinki khud tak cost negative hai unhe dhoondho, aur plant unse hokar jahan pahunche sab mark karo. Ye sahi hai par n cube steps leta hai, 500 substations par kareeb 12.5 crore.

### Optimal

Plant se saari lines n - 1 baar relax karo; tab bina loop wala har sabse sasta route mil chuka hai. Jo line ab bhi apne end ko kam kar sake wo peeche negative loop sabit karti hai, aur plant se pahunchne wale har negative loop me aisi line hoti hai. To un ends ko mark karo, phir unse aage lines follow karke jo mile sab mark karo. Na pahunche hue dark, marked broken, baaki apni current cost ke saath priced.

## Code likho

Input padho, `gridReport` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:subsidy-grid-three-groups-run]]

Time complexity O(n · m) hai aur extra space O(n + m) hai.

Aam galti: extra check me mile ends par ruk jaana. Aage ke substations bhi broken hain, chahe unki value theek dikh rahi ho.

**Pehle dhoondho negative loop kahan dikhta hai, phir use har pahunch wali jagah tak phailao.**
