## Samasya

**Batao ki depot se one-way lanes par koi ride kabhi na rukne wali hai ya nahi.**

```text
Input   Output
5 5     FOREVER
1 2
2 3
3 4
4 2
1 5
```

Depot se rider point 2 par pahunchta hai, aur lanes 2 se 3, 3 se 4 aur 4 se 2 loop banati hain. To wo hamesha ghoom sakta hai.

## Samasya samjho

- Lane sirf apni direction me chalti hai.
- Chunna rider ko hai, isliye `FOREVER` ke liye ek loop kaafi hai.
- Jis loop tak point 1 se pahunch na ho wo matter nahi karta.

> **Note:** Town me points ginti ke hain, to kabhi na rukne wali ride kisi point par wapas aayegi, yaani directed loop.

## Hal tak pahuncho

### Example 1: do raaste jo mil jaate hain

Lanes 1-2, 2-3, 1-3 lo. Walk 2 par, phir 3 par jaati hai, aur 3 aur 2 khatm hote hain. Phir depot lane 1-3 try karta hai. Point 3 pehle hi khatm hai, to loop nahi. Jawab `ENDS`.

**Kyun ye example?** Point 3 do baar milta hai, par lanes kabhi gol nahi ghoomti. Ek visited mark yahin fail hota hai.

### Brute force

Theek 1, 2, 3 aur aage lanes ke baad pahunchne wale points ka set rakho. `n` lanes ke baad bhi set khali nahi to loop hai. Saari lanes par `n` rounds tak, 100000 points ke liye bahut slow.

### Optimal

Point 1 se teen marks ke saath depth-first chalo. Point naya, current path par, ya khatm hota hai. Naye point wali lane gehrai me jaati hai. Path wale point wali lane loop band karti hai. Khatm point wali lane safe hai, kyunki uske aage sab jaanch ho chuka. Apna stack use karo, kyunki path bahut lamba ho sakta hai.

## Code likho

Input padho, `canRideForever` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:depot-rider-who-can-ride-forev-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: har visited point ko loop maanna. Sirf current path wale points ginte hain.

**Directed graph me loop matlab current path me wapas jaane wali edge.**
