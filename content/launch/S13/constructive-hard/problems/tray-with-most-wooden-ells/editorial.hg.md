## Samasya

**Tray par 4 squares wale jitne zyada ho sakein utne L pieces rakho aur dikhao.**

```text
Input   Output
4 5     4
        4 4 4 3 3
        4 2 2 3 1
        0 2 0 3 1
        0 2 0 1 1
```

Tray me 20 squares hain, to bharne ke liye 5 pieces chahiye. Ye namumkin hai, aur 4 pieces aa jaate hain.

## Samasya samjho

- Sabse badi ginti tray ke size se tay hai, par pieces dikhane bhi hain.
- Ek row ya ek column wali tray me kuch nahi aata.

> **Note:** Piece ke chaar squares kabhi 2 by 2 ka block nahi hote.

## Hal tak pahuncho

### Example 1: 2 rows aur 6 columns

Tray me 12 squares hain, yaani 3 pieces lagte hain. Pehli row black rango: 6 black squares. Har piece unme se 1 ya 3 dhakta hai. Teen odd numbers ka sum odd hota hai, kabhi 6 nahi. Isliye zyada se zyada 2 pieces.

**Kyun ye example?** Yahi colouring har us tray ka faisla karti hai jiska size modulo 8 me 4 chhodta hai.

### Brute force

Har ginti ke liye poori tray par search karo. Badi tray par positions bahut zyada ho jaati hain, khaaskar jab andaza 1 zyada ho.

### Optimal

`n * m` squares me zyada se zyada `n * m / 4` pieces aate hain. Agar `n * m` modulo 8 me 4 chhodta hai, to ek side even hai. Us side par lines ko baari baari rang do: aadhe squares, yaani even ginti, black hain, jabki odd ginti ke pieces odd black squares dhakte hain. Isliye ek piece kam hota hai. Bound tak pahunchne ke liye dekho ki 2 by 8 aur 3 by 8 blocks poore bhar sakte hain. 2 se upar har lambai kai 2 aur ek 3 ka sum hai, to 8 chaudi patti bina nuksaan kat jaati hai. Jab dono sides 9 tak aa jaayein tab ruko aur wahan search karo. Khaali squares ki ginti pata hai, isliye search chhoti hai.

## Code likho

Input padho, `packTray` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tray-with-most-wooden-ells-run]]

Time complexity O(n * m) hai aur extra space O(n * m) hai.

Aam galti: pattiyan tab tak kaatna jab tak ek akeli row ya column bache. Wahan kuch nahi aata, isliye 2 se 9 ki side par ruko.

**Colouring se bound milta hai, aur poore blocks bade case ko chhota bana dete hain.**
