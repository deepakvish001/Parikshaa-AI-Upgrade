## Samasya

**T tak wo seconds gino jinme theek k cameras flash karte hain, aur pehla wala batao.**

```text
Input       Output
5 12 3      2 4
2 3 4 2 6
```

Seconds 4 aur 8 par gap 2 se do flash aur gap 4 se ek, yaani theek 3. Second 6 par 4 aur second 12 par 5 hain.

## Samasya samjho

- Value `a` wala camera `a` ke har multiple par flash karta hai, `a` se shuru.
- Barabar values alag cameras hain aur har baar gine jaate hain.
- `a > T` wala camera raat me kabhi flash nahi karta.

> **Note:** `k = 0` allowed hai aur bina flash wale seconds poochhta hai.

## Hal tak pahuncho

### Example 1: teen cameras aur das seconds

`T = 10` lo, values 2, 5 aur 5, aur `k = 2`. Value 2 seconds 2, 4, 6, 8 aur 10 me 1 jodti hai. Value 5 ke do cameras hain aur wo seconds 5 aur 10 me 2 jodte hain. Second 5 me 2 flash hain, aur second 10 me 3. Theek 2 wala sirf second 5 hai, to output `1 5` hai.

**Kyun ye example?** Barabar cameras aur shared second se dono jaal dikhte hain.

### Brute force

Har second ke liye har camera test karo. Ye 500000 guna 100000, yaani 5 · 10^10 tests hain.

### Optimal

Sawaal ulta karo: har camera batata hai ki wo kin seconds ko chhoota hai. Barabar `a` wale cameras same seconds chhoote hain, isliye pehle har value ke cameras gino. Phir har maujood value `d` ke liye `d, 2d, 3d, ...` ko `T` tak chalo aur ginti jodo. `d` ka walk `T/d` steps ka hai, aur sabhi `d` par `T/d` ka sum karib `T ln T` hai. Aakhir me seconds ek baar scan karo.

## Code likho

Input padho, `flashSeconds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:the-blinking-street-cameras-run]]

Time complexity O(n + T log T) hai aur extra space O(T) hai.

Aam galti: Har camera ke liye alag multiples chalna. Value 1 wale bahut cameras hon to phir 5 · 10^10.

**Barabar periods ko group karo, phir multiples chalo.**
