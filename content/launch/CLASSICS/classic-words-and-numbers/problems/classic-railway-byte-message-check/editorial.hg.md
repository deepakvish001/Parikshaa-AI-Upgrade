## Samasya

**Batao byte message me kitne characters hain, ya ye ki wo legal nahi hai.**

```text
Input                    Output
6                        3
65 195 169 224 164 149
```

65 0 se shuru hai, to poora character hai. 195 110 se shuru hai aur ek byte maangta hai, 169. 224 1110 se shuru hai aur do bytes maangta hai, 164 aur 149.

## Samasya samjho

- Byte 0 se 255 tak ka number hai, yani theek 8 bits.
- Pehli byte ke shuru ke bits batate hain ki character kitna lamba hai.
- Ek bhi toota character poore message ko illegal bana deta hai.

> **Note:** Following byte kabhi character shuru nahi kar sakti, aur `11111xxx` legal message me kabhi nahi aata.

## Hal tak pahuncho

### Example 1: beech me kata hua character

Bytes 97, 226, 130 lo. 97 ek character hai. 226 `11100010` hai, to do bytes chahiye. 130 `10000010` hai aur ek poori karti hai. Message ek byte baaki rehte khatam ho jaata hai, to jawab `-1` hai.

**Kyun ye example?** Har byte akele me theek lagti hai, galti sirf message ke ant me dikhti hai.

### Brute force

Saare bytes ko bits ki ek lambi string likho aur chaaron shapes se character by character match karo. Sahi hai, par bina wajah 8 guna lambi string banti hai.

### Optimal

Ek counter `need` rakho. Agar `need > 0` hai to byte `10` se shuru honi chahiye: `b >> 6 == 2` check karo aur `need` ghatao. Warna shape padho: `b >> 7 == 0`, `b >> 5 == 6`, `b >> 4 == 14` ya `b >> 3 == 30`; baaki sab illegal. Ant me `need` 0 hona chahiye.

## Code likho

Input padho, `countCharacters` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-railway-byte-message-c-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: aakhri byte ke baad `need` 0 hai ya nahi check kiye bina ginti return karna.

**Jab stream khud apni length batati hai, to sirf baaki bytes ka counter chahiye.**
