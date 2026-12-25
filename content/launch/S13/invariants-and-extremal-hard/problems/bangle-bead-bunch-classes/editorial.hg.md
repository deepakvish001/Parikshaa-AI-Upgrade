## Samasya

**Har choodi ke liye sabse chhote number wali choodi batao jiska roop wo le sakti hai.**

```text
Input           Output
3 2             1 1 1
2 3
2 1 1 2 2
3 1 1 2 5 1 2
3 2 1 1 3 2 4
```

Rang 1 do-do me aur rang 2 teen-teen me gayab hota hai. Teeno choodiyan chhoti hokar rang 1 ka 1 moti aur rang 2 ke 2 moti ban jaati hain, to saare jawab 1 hain.

## Samasya samjho

- Choodi band hai: aakhri run pehle run ko chhoota hai.
- Paas ke runs ka rang ek ho sakta hai, tab wo ek hi run hain.
- Khaali dhaaga bhi baaki roopon jaisa ek roop hai.

> **Note:** Moti daalne se choodiyan alag nahi hotin: har trick ko wapas kiya ja sakta hai.

## Hal tak pahuncho

### Example 1: sire jo baar baar gayab hote hain

Dono guchha size 2 maano aur rang ke hisaab se runs 1, 2, 1, 2, 1 lo, har ek me ek moti. Stack kuch nahi hataata. Dono siron ka rang 1 hai, to 1 + 1 = 2 moti gayab hote hain. Ab dono siron ka rang 2 hai aur wo bhi gayab hote hain. Rang 1 ka ek moti bachta hai.

**Kyun ye example?** Siron ko ek baar jodna kaafi nahi hai.

### Brute force

Saare moti likho, baar baar guchhe dhoondho, aur saari jodiyon ko saari rotations me milao. Ek run me 10^6 moti hon to ye namumkin hai.

### Optimal

Seedhe dhaage par aakhri roop is par nirbhar nahi ki guchhe kis kram me gayab hue. Isliye (colour, count modulo k) ka stack use nikaal deta hai: naya run top se judta hai agar rang ek hai, aur count 0 ho to gayab ho jaata hai. Ghere me pehla aur aakhri run bhi chhoote hain. Unhe jodo jab tak rang ek hai. Juda hua run khaali na ho to ruk jao, warna agle do ke saath badho. Sabse chhota ghera ghumane ko chhod kar ek hi hota hai. Uska naam dono dishaon ki sabse chhoti rotation me se chhoti wali hai, aur ek map naam se pehli choodi batata hai.

## Code likho

Input padho, `sameBangle` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bangle-bead-bunch-classes-run]]

Time complexity O(R log m), R is the number of all runs hai aur extra space O(R) hai.

Aam galti: siron ko sirf ek baar jodna, ya akele run ko khud se jodna.

**Wapas ho sakne wali tricks me cheezein milani hon to dono ko ek sabse chhote roop me laao.**
