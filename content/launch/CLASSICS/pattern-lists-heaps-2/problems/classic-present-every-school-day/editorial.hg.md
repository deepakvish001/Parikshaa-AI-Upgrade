## Samasya

**Wo numbers dhoondo jo saari `k` sorted lists me hain, har ek sirf ek baar.**

```text
Input       Output
3           2
4 2 5 8 9   5 9
4 1 1 5 9
3 5 7 9
```

Numbers 5 aur 9 saare 3 registers me hain. Numbers 2 aur 8 sirf pehle me hain, aur 7 sirf teesre me.

## Samasya samjho

- Har register sorted hai, to pointer ko kabhi peeche nahi jaana padta.
- Ek register ke andar repeat ko doosra din nahi ginte.
- Ek bhi register khaali ho to jawab khaali hai.

> **Note:** Jawab sabse chhote register se lamba kabhi nahi ho sakta.

## Hal tak pahuncho

### Example 1: teen chhoti lists par target ka peecha

`3 6 8`, `6 8 9` aur `1 8` lo. Target 3 rakho. Doosri list 6 par pahunchti hai, to target 6. Teesri list 8 par pahunchti hai, to target 8. Pehli list 8 tak badhti hai aur doosri bhi 8 tak. Saari 3 maan gayi, to 8 jawab hai.

**Kyun ye example?** Ek number bachne se pehle target do baar badalta hai, aur yahi poora idea hai.

### Brute force

Har register ka set banao, ek-ek karke common nikaalo, phir sort karo. Kaam karta hai, par extra memory leta hai aur ye bhool jaata hai ki registers pehle se sorted hain.

### Optimal

Har register ke liye ek position aur ek target rakho. Registers par gol-gol ghoomo. Har ek me number target se chhota ho to aage badho. Number target ke barabar ho to ek aur register maan gaya; bada ho to wahi naya target hai, 1 haan ke saath. Jab `k` maan jaayein, target likho aur agla integer dhoondo, isse uske repeats bhi chhoot jaate hain. Koi register khatm ho to ruk jao.

## Code likho

Input padho, `commonValues` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-present-every-school-d-run]]

Time complexity O(N + k) hai aur extra space O(k) hai.

Aam galti: registers ki jagah kul appearances ginna, jisse ek din ki teen copies teen din lagti hain.

**Sorted lists me kabhi peeche mat jao: har pointer ko ab tak ke sabse bade number tak badhao.**
