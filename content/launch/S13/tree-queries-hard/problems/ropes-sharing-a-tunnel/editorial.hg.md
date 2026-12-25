## Samasya

**Wo rassiyan gino jo lift ke raaste ke saath kam se kam ek tunnel share karti hain.**

```text
Input         Output
7 7           2
1 2 2 1 5 5   0
1 3 5         1
1 3 4         1
3 4 1
3 6 7
2 1
3 1 3
3 3 4
```

Rassiyan 3 se 5 aur 3 se 4 hain. 4 se 1 ki lift dono se milti hai. 6 se 7 ki lift sirf cave 5 ko chhooti hai. Pehli rassi hatne ke baad aakhri do lifts ke liye ek rassi bachti hai.

## Samasya samjho

- Rassi ek baar ginti hai, chahe wo kai tunnels share kare.
- Cave ke andar milna nahi ginta.
- `u = v` wali rassi ya lift koi tunnel use nahi karti.

> **Note:** Saari tunnels ki rassiyan jodne se lambe shared hisse kai baar gine jaate hain.

## Hal tak pahuncho

### Example 1: do chains par ek shared hissa

Lift 6, 5, 2, 1 jaati hai, jahan 6, 5 side chain hai aur 2, 1 main chain. Ek rassi 6, 5, 2, 3 jaati hai. Side chain par tukde overlap karte hain: 1. Main chain par lift ki tunnel 2-1 hai aur rassi ki 3-2: overlap nahi. Dono side chain ko 5 par chhodte hain, par rassi 3 ko jaati hai aur lift 1 ko, to kuch nahi ghatta. Rassi 1 ginti hai.

**Kyun ye example?** Chain ko saath chhodna kaafi nahi; agli tunnel bhi wahi honi chahiye.

### Brute force

Har lift ko har rassi se milao: 25000 guna 25000 pairs, har ek me 60000 tak tunnels.

### Optimal

Do raaste ek lagataar tukda share karte hain. To shared tunnels minus do tunnels ke shared jod theek 1 hai, ya kuch shared na ho to 0. Heavy chain par ye antar 1 hai jab dono tukde overlap karte hain. Do Fenwick trees ye ginte hain: jo tukde lift ke tukde ke end tak shuru hue, minus jo usse pehle khatam hue. Phir chains ke beech ke shared jod ghatao. Top se neeche ka jod apne chain head se pehchana jaata hai, aur top ka jod apni do caves se. Har raaste me O(log n) tukde hain.

## Code likho

Input padho, `ropesMet` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ropes-sharing-a-tunnel-run]]

Time complexity O(n + q · log² n) hai aur extra space O(n + q) hai.

Aam galti: top ka jod sirf ek direction ke liye store karna.

**Judi hui cheez ko uske hisson minus jodon se gino.**
