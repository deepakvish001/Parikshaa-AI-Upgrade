## Samasya

**Signed 4-bit weights ko ek byte mein do karke pack karo, unhe sign ke saath wapas padho, aur packed bytes se exact scaled dot product nikalo.**

```text
Input       Output
1           213 114
4 0.5000    5 -3 2 7
5 -3 2 7    23.500000
10 4 -6 3
```

5 aur -3 ke jode ke halves 5 aur 13 hain, isliye byte 13 guna 16 + 5 = 213 hai; 213 ko wapas padhne par 5 milta hai, aur 13 - 16 = -3.

## Samasya samjho

- Jode ka pehla weight low half mein hai, doosra high half mein.
- 8 se 15 tak ke halves -8 se -1 tak ke numbers hain.
- Odd list ki padding kabhi jawab ka hissa nahi hoti; isiliye `unpack4` ko `n` milta hai.

> **Note:** Isse 8-bit weights ki memory aadhi ho jaati hai. 7 billion weights wala model lagbhag 3.5 GB aur apne scales mein aa jaata hai.

## Hal tak pahuncho

### Example 1: teen weights

Weights -2, 1 aur 4. Halves 14, 1 aur 4 hain. Pehla byte 1 guna 16 + 14 = 30 hai, doosra 0 guna 16 + 4 = 4. Wapas: 30 se 14 aur 1 milte hain, yaani -2 aur 1; 4 se 4 aur padding ka 0 milta hai, jo hata diya jaata hai.

**Kyun ye example?** Isme pehla weight negative hai aur lambai odd hai, yahi do jagah hain jahan packing bigadti hai.

### Brute force

Har weight ko chaar bits ka text banao, text jodo aur phir se dhoondho. Is par bharosa karna aasaan hai, par har weight par bahut zyada kaam hota hai.

### Optimal

`q & 15` aakhri 4 bits rakhta hai, aur negative number ke liye ye 16 jodne jaisa hi hai. Slices se har doosri value lo, use 4 se shift karo aur `|` se jodo. Unpack ke liye `data & 15` aur `data >> 4` halves dete hain; 7 se upar walon mein se 16 ghatao. Product se pehle dono ko `int64` banao.

## Code likho

Input padho, `pack4` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Mask bhool jaana. 8 bits mein -1 ke saare bits 1 hote hain, isliye wo high half ko bhi bigaad deta.

**Chaar bits apna sign khud nahi batate; padhte waqt tum use wapas dete ho.**
