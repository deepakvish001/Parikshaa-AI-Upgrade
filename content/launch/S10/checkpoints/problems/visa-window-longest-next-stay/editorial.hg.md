## Samasya

**Har aane wale din ke liye batao ki visitor lagataar kitne din ruk sakta hai.**

```text
Input      Output
2 3 10 5   0 3 3
1 3
8 9
10 11 14
```

10 din ki window aur 5 ki limit me din 10 tak paanch din use ho chuke hain. Din 11 se pehli visit dheere dheere window se nikalti hai, to 3 din fit hote hain.

## Samasya samjho

- Rule stay ke har din par lagta hai, sirf pehle din par nahi.
- Har sawaal wahi purani visits se shuru hota hai.
- Purani visits dinon ke block hain, aur wo arbon din lambi ho sakti hain.

> **Note:** Nayi stay ke din bhi window me gine jaate hain.

## Hal tak pahuncho

### Example 1: kisi bhi 6 din me 4 din ka rule

Purani visit din 1 se 3 hai, aur visitor din 7 par lautta hai. 1 din baad window 2..7 me 3 din hain. 2 din baad 3..8 me 3. 3 din baad 4..9 me 3. 4 din baad 5..10 me 4. To 4 din fit hote hain, jabki din 7 par sirf 2 khaali the.

**Kyun ye example?** Isse dikhta hai ki stay ke andar samay beetne se purane din chhoot jaate hain.

### Brute force

Ek din jodo aur window phir se gino. Window arab dinon ki ho sakti hai, to ye kabhi khatam nahi hota.

### Optimal

Ek din aage jaane par window me ek din judta hai aur zyada se zyada ek hatta hai. To ginti kabhi nahi ghatti, aur allowed lengths `1` se jawab tak hi hain. `0` se `l` ke beech binary search karo. Length `d` ke liye aakhri window `s + d - w` se shuru hoti hai. Wahan se purane din prefix sums aur visits par binary search se gino, phir `d` jodo.

## Code likho

Input padho, `longestStays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:visa-window-longest-next-stay-run]]

Time complexity O((n + q · log l) · log n) hai aur extra space O(n) hai.

Aam galti: din `s` par use hue dinon ko `l` se ghata kar jawab dena. Ye baad me nikalne wale din bhool jaata hai.

**Agar ginti sirf ek taraf chalti hai, to aakhri point check karo aur binary search lagao.**
