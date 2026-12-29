## Samasya

**Aise feeds rakho jinme chhote accounts apne followers ko likhte hain aur bade zaroorat par padhe jaate hain, aur unhe page page karke do.**

```text
Input               Output
13                  post 1 0
2                   post 2 1
follow asha board   post 3 0
follow ravi board   post 4 1
follow asha meena   asha: 4 3 2
post board 1        asha: 1
post meena 2        ravi: 3 1
post board 3        delete 3 yes
post meena 4
page asha 0 3
page asha 2 3
follow ravi meena
page ravi 0 5
delete 3
```

`asha` ki apni list me 2 aur 4 hain, aur 1 aur 3 wo `board` ki list se leti hai. Sabse naye se milakar 4, 3, 2 banta hai, aur agle page par 1.

## Samasya samjho

- Followers ki ginti post ke pal par faisla karti hai, aur sirf tab.
- Ek maker ke dono tarah ke posts ho sakte hain, kam followers ke din push hue aur zyada ke din kept.
- Kya dikhega ye padhte waqt tay hota hai: abhi kise follow karte hain aur kya delete hua.

> **Note:** Badi id matlab naya post, isliye samay ki zaroorat nahi.

## Hal tak pahuncho

### Example 1: ek maker jo chhota ho jaata hai

`limit` 2 lo. `x` aur `y` `m` ko follow karte hain, aur post 10 kept hai. `y` chhod deta hai, aur post 11 `x` ko push hota hai. `x` ko 11, 10 dikhta hai. Ab `y` phir follow karta hai aur use sirf 10 dikhta hai.

**Kyun ye example?** 11 push hua tab `y` nahi tha, par kept post har aane wale ka intezaar karta hai.

### Brute force

Saare posts unke pal ki bheed ke saath rakho aur har page par har post jaancho. 3000 lines par ek page me hazaaron jaanch, zyadatar anjaan logon ke posts ki.

### Optimal

Har vyakti ko push hui ids ki list do aur har maker ko kept ids ki list; dono kram me badhti hain. Page vyakti ki list ko un makers ki lists se milata hai jinhe wo abhi follow karta hai, sabse naye se neeche. Har id ek table se jaanchi jaati hai, id se maker, jisme se delete hue posts hata diye jaate hain. Page bharte hi milana ruk jaata hai. Delete ek hi kadam hai, chahe id kitni bhi lists me ho.

## Code likho

Ek `Feed` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(followers) per pushed post, O(m + r log m) per page with m makers followed and r ids read hai aur extra space O(entries in all lists) hai.

Aam galti: Pehle page kaatna aur baad me chhaanna. Sab theek lagta hai jab tak upar kuch biki hui sarees na hon; tab page chhota ya khaali aata hai, aur app samajhta hai ki feed khatam ho gaya.

**Ids pehle likho, kya dikhega ye padhte waqt tay karo.**
