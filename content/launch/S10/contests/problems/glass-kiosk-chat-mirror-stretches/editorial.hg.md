## Samasya

**Wo stretches gino jo kaanch ke peeche se bhi waise hi dikhte hain.**

```text
Input   Output
bodxo   4
```

`bodxo` me akele letters `o`, `x`, `o` safe hain. `bod` safe hai kyunki `b` aur `d` partner hain aur `o` waisa hi dikhta hai. Isse lamba koi nahi.

## Samasya samjho

- Stretch safe tab hai jab pehla letter aakhri ka flip ho, doosra doosre aakhri ka, aur aise hi.
- Odd length stretch me beech wala letter `i l o v w x` me se hona chahiye.
- 3·10^5 letters ke message me lagbhag 4.5·10^10 safe stretches ho sakte hain.

> **Note:** Ye aam palindrome nahi hai: `bob` dono taraf se same padha jaata hai par safe nahi.

## Hal tak pahuncho

### Example 1: partner letters wala chhota message

`dpqb` lo. Beech ka `pq` safe hai. Uske dono taraf `d` aur `b` hain, jo partner hain, to `dpqb` bhi safe hai. Koi akela letter safe nahi, to jawab 2 hai.

**Kyun ye example?** Isse dikhta hai ki safety centre se bahar ki taraf, ek ek pair karke badhti hai.

### Brute force

Har stretch ko flip karke check karo: lagbhag n³ kaam. Har centre se badhana bhi saare `o` wale message par n² hai.

### Optimal

Ek hi centre ke safe stretches ek doosre ke andar hote hain, isliye har centre ka sirf sabse bada radius chahiye. Wo safe stretch yaad rakho jo sabse right tak jaata hai. Uske andar ke centre ka left me ek mirror centre hai, aur mirror ka radius, border par kaat kar, yahan bhi sahi hai, kyunki do baar flip karne par wahi letter milta hai. Phir aage haath se badhao. Har safal badhotari right border aage karti hai, to total linear hai. Saare radius 64 bit number me jodo.

## Code likho

Input padho, `countMirror` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:glass-kiosk-chat-mirror-stretc-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: odd stretch ke beech me koi bhi letter maan lena.

**Radius wali trick har us matching niyam par chalti hai jo mirroring ke baad bhi tika rahe.**
