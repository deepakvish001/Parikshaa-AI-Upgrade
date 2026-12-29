## Samasya

**Riders ko cab se milao, har trip ko uski states se guzaaro aur fees ka hisaab karo.**

```text
Input                Output
10                   yes
cab c1 0 0           yes
cab c2 5 5           1
request mina 4 4 0   coming c2
show 1               yes
arrive 1             yes
start 1              -1
cancel 1 500         112
finish 1 10 4        finished c2
show 1               0
owes mina
```

Paas wali cab ko trip milti hai aur wo rider ko 6 unit door le jaati hai. Ride ke beech ka cancel -1 ke saath mana hota hai aur kuch nahi badalta.

## Samasya samjho

- Chhodi hui trip ka number wahi rehta hai, use nayi cab aur nayi ghadi milti hai.
- Fee rider par baaki hoti hai, isliye wo us trip se zyada jeeti hai jisne use banaya.
- Service nahi jaanti ki ek cab doosri se behtar kyun hai; rule jaanta hai.

> **Note:** States aur unke beech ke teer hi yahan asli design hain. Pehle unhe banao.

## Hal tak pahuncho

### Example 1: do driver, ek rider

0 par cab a trip leti hai. 300 par uska driver chhod deta hai aur cab b le leti hai. 400 par rider cancel karta hai: b ke paas trip 100 second se hai, isliye muft hai. b pahunch chuki hoti to 50 lagte.

**Kyun ye example?** Isse dikhta hai ki ghadi abhi wali cab ki hai, request ki nahi.

### Brute force

Har trip ko kuch booleans do aur har method mein unhe jaancho. Chhodne ke baad `arrived` ko haath se wapas karna padta hai, aur ek bhooli hui line se ride bina cab ke shuru ho jaati hai.

### Optimal

`Trip` ke paas ek state, uski cab, cab milne ka waqt aur chhodne wale drivers hain; cancel fee wo khud nikalti hai. `Cab` apni jagah aur poori ki hui trips jaanti hai. `CabService` mein ek lookup hai jo chalne wali states ka naam leta hai, aur ek method jo cab dhoondhta hai, request aur chhodne dono ke liye. Baaki fees ek service object ki hain. Match karne ka naya tareeka matlab naya rule.

```text
 CabService ----------------> «interface» MatchRule
 request, arrive, start        score(distance, trips)
 finish, cancel, giveUp          ^            ^
 owed: rider -> rupees           |            |
     |           |              Near      Fair (the program's)
     | 0..*      | 0..*
     v           v
    Trip ------> Cab
    state, since  place, free, trips done
    gaveUp: 0..* Cab

 coming -> waiting -> riding -> finished
    \________\____> cancelled
```

## Code likho

Ek `CabService` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c) for a match, O(1) for the rest, with c cabs hai aur extra space O(c + t) hai.

Aam galti: Chhodne ko nayi request samajhna. Purana driver phir sabse paas hai aur trip usi ko wapas milti hai, ya rider ke haath mein number badal jaata hai.

**Ek state, use jaanchne ki ek jagah, aur har yaad apne maalik ke paas.**
