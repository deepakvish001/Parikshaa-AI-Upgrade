## Samasya

**Compressor ki har jagah ke liye saari drills par sabse bada `a_i + b_i · d` nikaalo.**

```text
Input       Output
5           11 9 16 11 9
1 1 2 2
6 2 9 4 1
1 3 0 2 5
```

Cave 1 se cave 5 ki drill do tunnels door hai aur use 11 chahiye. Cave 5 se uski apni drill ko sirf 1 chahiye, aur cave 3 ki drill 9 se tay karti hai.

## Samasya samjho

- Sabse badi zaroorat wali drill aur sabse leaky hose wali drill kaafi nahi: koi bhi drill kahin tay kar sakti hai.
- Drill apni hi cave ke liye bhi tay kar sakti hai, `d = 0` ke saath.

> **Note:** Jawab 4 billion se upar jaate hain, to 32 bits kaafi nahi.

## Hal tak pahuncho

### Example 1: teen bahari caves wala star

Centre 1 hai, bahari caves 2, 3 aur 4 hain. Groups {2, 4} aur {3} hain. Cave 2 ki drill ki zaroorat 1 aur loss 5 hai, to centre par uski line 6 + 5x hai. Cave 3 x = 1 se poochhti hai aur 11 paati hai. Cave 2 ko ye nahi poochhna: use apni hi drill ke liye 11 milta, jabki 1 chahiye. Caves 2 aur 4 baad me hisse {1, 2, 4} me milti hain.

**Kyun ye example?** Isse dikhta hai ki centre par saari lines se poochhna ek jaal hai.

### Brute force

Har cave se search: 40000 guna 40000 steps.

### Optimal

Ek centre cave lo aur uski branches ko do groups me daalo, agli branch hamesha chhote group me. Tab har group me zyada se zyada karib teen chauthai tunnels hoti hain. Centre se e door wali drill line `(a + b · e) + b · x` hai. Lines ko shuru se `b` ke kram me rakho, to upper border linear time me banta hai. Use x = 1, 2, 3 aur aage ek pointer se poochho. Phir har group ke saath aage badho, aur centre dono me hota hai. Levels O(log n) hain.

## Code likho

Input padho, `pressureNeeded` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-compressor-for-every-hose-run]]

Time complexity O(n · log n) hai aur extra space O(n) hai.

Aam galti: cave ko apni hi side ki lines se poochhne dena; minimum me ye chalta hai, yahan nahi.

**Jab zyada bada value nuksan kare, to theek do sides me baanto.**
