## Samasya

**Jo controllers ek doosre ko kabhi kabhi hi sunte hain, wo ek leader par razi hon, har term me zyada se zyada 1.**

```text
Input    Output
8        wake | 0 candidate term 1 | to 1: ask 1 | to 2: ask 1
3        ask 1 from 0 | 1 follower term 1 | to 0: vote 1 yes
wake 0   vote 1 yes from 1 | 0 leader term 1 | to 1: lead 1 | to 2: lead 1
give 0   ask 1 from 0 | 2 follower term 1 | to 0: vote 1 yes
give 1   lead 1 from 0 | 1 follower term 1 | to 0: heard 1
give 0   wake | 1 candidate term 2 | to 0: ask 2 | to 2: ask 2
give 0   vote 1 yes from 2 | 0 leader term 1
wake 1
give 1
```

Controller 0 khud ko vote deta hai aur controller 1 ka vote paata hai: ye 3 me se 2 hain. Teesra vote tab aata hai jab wo leader ban chuka hai.

## Samasya samjho

- Term ek koshish ka number hai. Bada term hamesha chhote se jeetta hai.
- Controller har term me 1 vote deta hai. Ek hi group ki do majorities me koi common hota hai, isliye ek term me 2 leaders nahi ho sakte.
- 2 controllers kuch der khud ko leader keh sakte hain, par alag alag terms me.

> **Note:** Aksar koi nahi jeetta: 2 candidates me votes bant jaate hain. Tab koi phir jaagta hai aur bada term shuru karta hai.

## Hal tak pahuncho

### Example 1: 2 candidates ke beech ek crash

3 controllers me se 0 aur 2 dono term 4 me poochte hain. Controller 1, 0 ko vote deta hai, phir crash hota hai. Laut kar wo disk se padhta hai: term 4, vote 0 ko. 2 ka sawaal aata hai, aur jawab nahi hai. Term 4 sirf 0 jeet sakta hai.

**Kyun ye example?** Controller 1 apna vote bhool jaata, to 2 ke paas bhi 3 me se 2 votes hote, aur dono pump chal padte.

### Brute force

Har controller ke saare events rakho aur unse uska term, vote aur state nikalo. Sahi hai, par har message par poore beete samay par chalna padta hai.

### Optimal

Bade term ka niyam sabse pehle rakho, har kind ke message ke liye: naya term, vote khaali, follower. Uske baad har kind ko ek do line hi chahiye. `term` aur `voted` disk par hain, voters ka set memory me, kyunki crash hua candidate waise bhi naye sire se shuru karta hai.

## Code likho

Ek `Controller` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per call hai aur extra space O(n) per controller hai.

Aam galti: Voters ki jagah votes ginna, ya purane term ke votes ginna. Network achha ho to dono chalte hain, aur kharab ho to bina majority ke leader bana dete hain.

**Har term me ek vote, dene se pehle likha hua: yahi 2 leaders ko alag rakhta hai.**
