## Samasya

**Wo pehla pal dhoondo jab koi network bina generator ke na ho.**

```text
Input   Output
6 2 5   4
1 5
1 2
3 4
2 6
4 5
2 3
```

Chaar towers dark se shuru hote hain. Cables 1, 2 aur 3 ke baad 3, 2 aur 1 dark networks bachte hain. Cable 4 aakhri wale ko powered tower se jodti hai, to jawab 4 hai.

## Samasya samjho

- Network powered hai agar uske kisi ek tower par generator ho.
- Jawab 0 bhi ho sakta hai, jab har tower par generator ho.
- Ek baar saare networks powered ho jaayein to powered hi rehte hain.

> **Note:** Cable kabhi naya dark network nahi banati, to dark ginti sirf ghatti hai.

## Hal tak pahuncho

### Example 1: do dark networks milte hain

Towers 1 se 5, generator tower 5 par. 4 dark networks hain. Cable 1-2 se 3. Cable 3-4 se 2. Cable 2-3 se 1, jabki koi nayi power nahi aayi. Cable 4-5 se 0.

**Kyun ye example?** Do dark networks jodne se bhi ginti ghatti hai, jo aasaani se chhoot jaata hai.

### Brute force

Har cable ke baad saare networks search karo aur har ek me generator dhoondo. Ye har cable par order n hai.

### Optimal

Disjoint set union me har leader par power flag aur dark networks ki ginti rakho, jo n minus g se shuru hoti hai. Cable do alag leaders jode to ginti ek ghatti hai, jab tak dono sides powered na hon. Naya leader powered hai agar koi ek side thi. Ginti zero hote hi cable number lautao.

## Code likho

Input padho, `backupReady` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:every-tower-network-has-backup-run]]

Time complexity O(n + m · α(n)) hai aur extra space O(n) hai.

Aam galti: ginti tabhi ghatana jab power kisi dark network tak pahunche, aur dark plus dark bhool jaana.

**Saare sets check mat karo, kharab sets ki ginti rakho.**
