## Samasya

**Wo stretches gino jinke saare galat lamps stretch ke andar hi press karke theek ho sakein.**

```text
Input   Output
5       6
00000
11100
```

Sirf beds 1, 2, 3 galat hain. Jis stretch me teeno hain wo chalta hai, aur jisme ek bhi nahi wo bhi. Kul 6.

## Samasya samjho

- Galat lamp wo hai jahan `s` aur `t` alag hain.
- Ek press `i mod 3` wale har rang ka ek lamp badalta hai.
- 1 ya 2 beds ke stretch me koi press nahi ho sakta.

> **Note:** Har press teeno rang ki parity ek saath palat-ta hai, isliye theek stretch ki teeno parity barabar honi chahiye. Ye kaafi bhi hai: baayen se press karte jao, aur bache do lamps apne aap sahi nikalte hain.

## Hal tak pahuncho

### Example 1: teeno ginti odd

7 beds lo jinme beds 1, 4 aur 7 galat hain. Teeno ek hi rang ke hain, to wo rang odd aur baaki even: theek nahi hoga. Agar beds 1, 2 aur 6 galat hon, to har rang odd hai, aur beds 1 se 3, phir 3 se 5, phir 4 se 6 press karne se theek ho jaata hai.

**Kyun ye example?** Teeno ginti odd hona bhi theek hai, aur ye bhoolna aasaan hai.

### Brute force

Har left end se right badhao aur greedy press karo. 200000 beds par ye karib 20 billion steps hain.

### Optimal

3 bit ki state rakho: prefix me har rang ke galat lamps ki parity. Stretch ki parity do states ka XOR hai. Teeno barabar tab hain jab XOR `000` ya `111` ho. To state aur uske complement ko ek hi key maano, aur same key wale pairs gino, khaali prefix ko bhi. Keys sirf 4 hain.

## Code likho

Input padho, `countStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ward-lamps-three-at-a-time-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: total ko 32 bits me rakhna, ya teeno ginti ka even hona maangna.

**Dhundho ki move kya kabhi nahi badalta, phir un prefixes ko gino jo usme same hain.**
