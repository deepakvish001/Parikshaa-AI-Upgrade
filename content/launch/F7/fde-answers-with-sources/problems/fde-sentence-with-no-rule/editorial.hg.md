## Samasya

**Sirf wo sentences bhejo jinhe unka apna kam se kam ek source sach mein sambhalta hai.**

```text
Input
1
{"need": 60, "sources": ["Gates close at 9 pm.", "Guests may not stay overnight in the hostel."], "sentences": [{"text": "Gates close at 9 pm.", "marks": [1]}, {"text": "Guests may stay overnight.", "marks": [2]}]}

Output
{"dropped": [1], "kept": [{"marks": [1], "text": "Gates close at 9 pm."}]}
```

"Guests may stay overnight" ke saare words source mein hain, par source mana karta hai. Sirf words dekhte to ye nikal jaata.

## Samasya samjho

- Numbers saare hone chahiye; words ka ek hissa kaafi hai, kyunki model apne shabd le sakta hai.
- Result ke `marks` mein sirf wo sources hain jo sambhalte hain, isliye padhne wala galat page nahi kholta.
- Hata hua sentence agle ko bhi saath le ja sakta hai.

> **Note:** Ye mota test hai. "Must" aur "may" ka farak ise nahi dikhta. Uske liye teams doosra model lagati hain, aur ye saste checks aage rakhti hain.

## Hal tak pahuncho

### Example 1: mess bill par do sentences

"The bill is Rs 90" ke paas mark nahi, wo "It is due on the 5th [1]" se `[1]` udhaar leta hai. Source 1 kehta hai Rs 900, 5 tareekh tak. Pehla apne number ki wajah se hat-ta hai, aur doosra, sach hote hue bhi, uske saath jaata hai.

**Kyun ye example?** Ek galat number dono ko hata deta hai, kyunki padhne wala poochhega "kya due hai?"

### Brute force

Har sentence ke marks aage dekh kar dhoondho, words ek ek karke gino, phir ishaara karne wale sentences round ke baad round hatao. Har sentence kai baar padha ja sakta hai.

### Optimal

Har source ke facts ek baar nikalo. Marks peeche se aage do. Phir aage chalo: har mark ke liye numbers, "na" aur words jaancho, aur ek flag rakho ki pichhla hata tha ya nahi.

## Code likho

Input padho, `keep_supported` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m · c) per case, c the marks of a sentence hai aur extra space O(m) hai.

Aam galti: Test se pehle saare bataye sources ko jod dena. Tab "The late fee is Rs 750" nikal jaata hai, ek rule ki fee aur doosre ka number le kar.

**Ek sentence, ek source, aur teeno test.**
