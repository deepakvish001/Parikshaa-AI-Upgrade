## Samasya

**Gol ghere ki tag string s ko sabse kam moves me t banao, jahan ek move do barabar padosi tags badalta hai.**

```text
Input    Output
6        3
LRRLRR
RRRRRR
```

Pehle sample ke liye teen move kaafi hain, aur ek mark ko teen jagah chalna padta hai, to kam moves namumkin hain.

## Samasya samjho

- Crate ghere me hain, to aakhri aur pehla padosi hain.
- Move ko do barabar tags chahiye aur wo dono badalta hai.
- Har letter ki ginti badal sakti hai, to seedhi ginti kuch nahi batati.

> **Note:** n even hai, isliye poore ghere me odd aur even positions baari-baari aati hain.

## Hal tak pahuncho

### Example 1: do marks jinhe join paar karna chahiye

Har doosra letter palatne ke baad jahan L dikhe use marked kaho. 8 jagah lo, marks 1 aur 2 par aur target 7 aur 8 par. Aage chalne me har mark ke 6 kadam, kul 12. Join ke upar se peeche jaane me har mark ke 2 kadam, kul 4. Prefix surplus 1, 2, 2, 2, 2, 2, 1, 0 hai. Iska median 2 hai, aur 2 se dooriyon ka jod 4 hai.

**Kyun ye example?** Isse dikhta hai ki seedhi line wala jawab ghere par bahut bada ho sakta hai.

### Brute force

s se pahunchne wali saari tag strings level dar level khojo. Strings 2^n hain, to n = 20 ke aaspaas ye ruk jaata hai.

### Optimal

s aur t me har doosri position ke letters palto. Do barabar padosi ab do alag ban jaate hain, aur move unhe adal-badal karta hai. Yaani mark khaali padosi par chalta hai. Marks ki ginti barabar honi chahiye, warna -1. Position i ke baad wale edge se D[i] - c marks guzarte hain, jahan D prefix surplus hai aur c sab edges ke liye same. Moves in flows ke absolute values ka jod hain, jo c ke D ka median hone par sabse kam hai.

## Code likho

Input padho, `fewestPairMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:crate-ring-move-in-pairs-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Ye bhoolna ki mark ghere me ulti taraf se bhi ja sakta hai.

**Jab move do padosiyon ko badle, to har doosri position ko ulta padhkar dekho.**
