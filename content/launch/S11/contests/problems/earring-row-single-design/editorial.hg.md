## Samasya

**Har hisse ke liye batao jodi banane ke baad kaunsa design bacha: koi nahi, theek ek, ya kai.**

```text
Input         Output
6 4           9
4 9 4 7 9 7   0
1 3           -1
1 6           7
2 4
1 5
```

Hisse 1..3 me 4 9 4 hai, to dono 4 jodi bante hain aur 9 bachta hai. Hisse 1..6 me har design do baar hai. Hisse 2..4 me teen design bachte hain. Hisse 1..5 me sirf 7 bachta hai.

## Samasya samjho

- Design tab bachta hai jab hisse me uski ginti odd ho.
- Sirf akele bache design ka number batana hai. Do ya zyada par `-1`.
- Design numbers bade hain, par alag numbers zyada se zyada `n` hain.

> **Note:** Xor me jodiyan kat jaati hain, isliye prefix xor se kisi bhi hisse ki value turant milti hai.

## Hal tak pahuncho

### Example 1: aise numbers jo seedhe xor ko dhokha dete hain

Line 1 2 3 lo. Numbers ka xor 0 hai, jabki teeno design bache hue hain. Random tags ke saath teeno tags ka xor ek naya 64-bit number hota hai. Wo na 0 hai, na kisi design ka tag, to jawab -1 hai.

**Kyun ye example?** Isse dikhta hai ki design numbers khud bekaar tag hain, kyunki unme pattern hote hain.

### Brute force

Har hisse par chalo aur set me designs ko jodo-hatao. Ye ek billion se zyada steps ho sakta hai.

### Optimal

Har alag design ko random 64-bit tag do aur yaad rakho kaunsa tag kis design ka hai. Tags ka prefix xor banao. Hisse ke liye do prefix ka xor lo. Zero yaani kuch nahi bacha. Result koi jaana hua tag ho to ek design bacha. Warna kai bache. Galat jawab ke liye random 64-bit collision chahiye, jo lagbhag kabhi nahi hota.

## Code likho

Input padho, `lonelyDesigns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:earring-row-single-design-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: design numbers ka xor lekar result par bharosa karna, kyunki alag designs bhi kat sakte hain.

**Jab xor se sets alag karne hon, to use asli values nahi, random tags do.**
