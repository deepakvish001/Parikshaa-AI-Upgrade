## Samasya

**Har junction ko timer ya sensor do taaki daam aur fines ka jod sabse kam ho.**

```text
Input       Output
5 5         15
3 8 2 9 4
7 2 6 3 5
1 2 1 4
2 3 1 3
1 3 0 5
3 4 1 2
4 5 0 6
```

Timer, sensor, timer, sensor, sensor ka kharch 3 + 2 + 2 + 3 + 5 = 15 hai aur koi ichchha nahi tootti. Paanch sabse saste daam ka jod 14 hai, par wo road 4-5 ki ichchha todte hain, jiska fine 6 hai.

## Samasya samjho

- Road ka fine ek hi baar lagta hai, uske siron ka daam jo bhi ho.
- Kind `0` ki road alag siron par fine leti hai. Kind `1` ki road ek jaise siron par.
- Junctions kai connected parts bana sakte hain, aur har part ke apne marks hote hain.

> **Note:** Loops wala waada hi marks ko mumkin banata hai. Uske bina problem bahut zyada mushkil hoti.

## Hal tak pahuncho

### Example 1: ek line me teen junctions

Timer ke daam 1, 6, 1 aur sensor ke 6, 1, 6 lo, aur 4 fine wali do kind 1 roads: 1-2 aur 2-3. Junction 2 ko mark 1 milta hai, to uske daam badal kar 1 aur 6 ho jaate hain. Ab teeno junctions ek hi side ko 1 me pasand karte hain, aur koi road cut nahi hoti. Total 3 hai.

**Kyun ye example?** Badalne ke baad pasand ki sides mil jaati hain, jo asli naamon me chhupi thi.

### Brute force

Saare tarike try karne me `2^n` rounds lagte hain. 500 junctions par ye kabhi khatam nahi hota.

### Optimal

Minimum cut kisi edge ka paisa tab leta hai jab uske sire alag side par hon. Kind 0 isme fit hai. Kind 1 ke liye do siron ko ulte marks do aur marked junction par "side A" ko "sensor" padho. Tab dono tarah ki road theek cut hone par paisa leti hai. Source se doosri side ka daam jodo, sink se is side ka daam, aur har road ko dono directions me `w` se.

## Code likho

Input padho, `cheapestSignals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:timer-or-sensor-at-every-junct-run]]

Time complexity O(n^2 · m) worst case for Dinic, far less in practice hai aur extra space O(n + m) hai.

Aam galti: sirf junction 1 se mark karna. Baaki connected parts ke marks galat reh jaate hain.

**Labels ke naam tab tak badlo jab tak har fine ek cut edge na ban jaye.**
