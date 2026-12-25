## Samasya

**Saare walks par guide ki lines ko jodo.**

```text
Input   Output
5       22
ab.ba
```

`ab.ba` me tank 1, 2, 4 aur 5 par 5, 8, 4 aur 5 walks me line aati hai. Jod 22 hai.

## Samasya samjho

- Walk ek start aur ek end ki jodi hai, to sabse lambi row me karib 20 billion walks hain.
- Har line ek tank aur ek walk se judi hai, isliye total tank dar tank gina ja sakta hai.
- Khaali tank par kabhi line nahi aati aur memory kabhi nahi badalti.

> **Note:** Total karib 10^15 tak ja sakta hai, to 64-bit integer chahiye.

## Hal tak pahuncho

### Example 1: gap ke saath do ek jaisi machhliyan

`c.c` lo. Tank 1 par line tab aati hai jab walk tank 1 se shuru ho: 1 start guna 3 ends yaani 3. Tank 3 par line tabhi aati hai jab walk tank 1 ke baad shuru ho: 2 starts guna 1 end yaani 2. Total 5 hai.

**Kyun ye example?** Beech ka tank khaali hai, to faisla padosi nahi balki pehle wali machhli karti hai.

### Brute force

Har start se right chalo aur aakhri kism aur ab tak ki lines rakho. Har step ek walk hai, to karib 20 billion steps lagte hain.

### Optimal

Dono sums ko palat do: har tank ke walks gino. Tank `i` par line tab aati hai jab walk me `i` ho aur guide ne abhi wahi kism na dekhi ho. Maan lo left me sabse paas wala machhli wala tank `j` hai. Agar uski kism same hai, to start `j+1` se `i` ke beech hona chahiye, yaani `i - j` starts. Warna saare `i` starts chalte hain, kyunki `j` ke baad ka start `i` ko pehla bana deta hai, aur `j` tak ka start theek pehle alag kism dikhata hai. End `n - i + 1` tanks me se koi bhi ho sakta hai. Aakhri position aur kism ke saath ek pass kaafi hai.

## Code likho

Input padho, `guideLines` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:aquarium-guide-lines-every-wal-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: `.` ko ek kism maanna, ya usse aakhri kism mita dena.

**Jab total saare subarrays par ho, to poochho ki har position kitna jodti hai.**
